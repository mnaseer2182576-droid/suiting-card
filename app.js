(function () {
        'use strict';

        // 1. Clean logo guard: hide image cleanly if ./logo.png fails (no duplicate text/badge)
        var brandLogo = document.getElementById('brandLogo');
        if (brandLogo) {
            brandLogo.addEventListener('error', function () {
                brandLogo.hidden = true;
                brandLogo.style.display = 'none';
            });

            if (brandLogo.complete && brandLogo.naturalWidth === 0) {
                brandLogo.hidden = true;
                brandLogo.style.display = 'none';
            }
        }

        // 2. Bilingual English <-> Roman Urdu toggle (ALWAYS defaults to English, NO persistence)
        var body = document.body;
        var dict = {};
        try {
            dict = JSON.parse(body.getAttribute('data-i18n') || '{}');
        } catch (e) {
            dict = {};
        }

        var currentLang = 'en';
        var langToggleBtn = document.getElementById('langToggleBtn');
        var langToggleText = document.getElementById('langToggleText');
        var whatsappAction = document.getElementById('whatsappAction');
        var copyPaymentBtn = document.getElementById('copyPaymentBtn');
        var copyBtnLabel = document.getElementById('copyBtnLabel');
        var copyFeedback = document.getElementById('copyFeedback');
        var copyToast = document.getElementById('copyToast');
        var copyIconDefault = copyPaymentBtn ? copyPaymentBtn.querySelector('.copy-icon-default') : null;
        var copyIconDone = copyPaymentBtn ? copyPaymentBtn.querySelector('.copy-icon-done') : null;

        var copyTimer = null;
        var toastTimer = null;

        function applyLanguage(lang) {
            var safeLang = lang === 'ur-latn' ? 'ur-latn' : 'en';
            var strings = dict[safeLang];
            if (!strings) {
                return;
            }

            currentLang = safeLang;
            document.documentElement.setAttribute('dir', 'ltr');
            document.documentElement.setAttribute('lang', safeLang === 'ur-latn' ? 'ur-Latn' : 'en');

            if (typeof strings.docTitle === 'string') {
                document.title = strings.docTitle;
            }

            var nodes = document.querySelectorAll('[data-i18n-text]');
            for (var i = 0; i < nodes.length; i++) {
                var key = nodes[i].getAttribute('data-i18n-text');
                if (key && typeof strings[key] === 'string') {
                    nodes[i].textContent = strings[key];
                }
            }

            if (langToggleBtn && langToggleText) {
                langToggleText.textContent = strings.toggleLabel;
                langToggleBtn.setAttribute('aria-label', strings.toggleAria);
                langToggleBtn.setAttribute('aria-pressed', safeLang === 'ur-latn' ? 'true' : 'false');
            }

            if (whatsappAction && whatsappAction.tagName === 'A' && strings.waUrl && strings.waUrl.indexOf('https://') === 0) {
                whatsappAction.setAttribute('href', strings.waUrl);
            }

            if (copyBtnLabel && copyPaymentBtn && !copyPaymentBtn.classList.contains('is-copied')) {
                copyBtnLabel.textContent = strings.copyBtn;
            }
        }

        if (langToggleBtn) {
            langToggleBtn.addEventListener('click', function () {
                applyLanguage(currentLang === 'en' ? 'ur-latn' : 'en');
            });
        }

        // 3. Rock-solid Clipboard Copy (Clipboard API + hidden textarea execCommand fallback)
        var COPY_TEXT = 'Raast ID: 03156240440\nAccount Title: MUHAMMAD SHEHZAD';

        function legacyExecCopy(text) {
            return new Promise(function (resolve, reject) {
                var ta = document.createElement('textarea');
                ta.value = text;
                ta.setAttribute('readonly', '');
                ta.style.position = 'fixed';
                ta.style.top = '0';
                ta.style.left = '-9999px';
                ta.style.width = '2em';
                ta.style.height = '2em';
                ta.style.padding = '0';
                ta.style.border = 'none';
                ta.style.outline = 'none';
                ta.style.boxShadow = 'none';
                ta.style.background = 'transparent';
                ta.style.opacity = '0';
                ta.style.fontSize = '16px';
                document.body.appendChild(ta);

                try {
                    ta.focus();
                    ta.select();
                    ta.setSelectionRange(0, text.length);
                    var ok = document.execCommand('copy');
                    document.body.removeChild(ta);
                    if (ok) {
                        resolve();
                    } else {
                        reject(new Error('execCommand_copy_failed'));
                    }
                } catch (err) {
                    if (ta.parentNode) {
                        ta.parentNode.removeChild(ta);
                    }
                    reject(err);
                }
            });
        }

        function copyText(text) {
            if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
                return navigator.clipboard.writeText(text).catch(function () {
                    return legacyExecCopy(text);
                });
            }
            return legacyExecCopy(text);
        }

        function showToast(message, isError) {
            if (!copyToast) {
                return;
            }
            copyToast.textContent = message;
            copyToast.classList.toggle('is-error', Boolean(isError));
            copyToast.classList.add('is-visible');

            if (toastTimer) {
                window.clearTimeout(toastTimer);
            }
            toastTimer = window.setTimeout(function () {
                copyToast.classList.remove('is-visible');
            }, 2000);
        }

        function showCopyFeedback(isError) {
            var strings = dict[currentLang] || dict.en || {};
            var msg = isError
                ? (strings.copyFail || 'Unable to copy automatically. Please select and copy.')
                : (strings.copiedText || 'Copied!');

            if (!isError && copyPaymentBtn && copyBtnLabel) {
                copyPaymentBtn.classList.add('is-copied');
                copyBtnLabel.textContent = msg;
                if (copyIconDefault) {
                    copyIconDefault.hidden = true;
                }
                if (copyIconDone) {
                    copyIconDone.hidden = false;
                }
            }

            if (copyFeedback) {
                copyFeedback.textContent = isError
                    ? msg
                    : (currentLang === 'ur-latn' ? 'Raast details copy ho gayin!' : 'Copied to clipboard!');
                copyFeedback.classList.toggle('is-success', !isError);
                copyFeedback.hidden = false;
            }

            showToast(msg, isError);

            if (copyTimer) {
                window.clearTimeout(copyTimer);
            }
            copyTimer = window.setTimeout(function () {
                var active = dict[currentLang] || dict.en || {};
                if (copyPaymentBtn) {
                    copyPaymentBtn.classList.remove('is-copied');
                }
                if (copyBtnLabel && active.copyBtn) {
                    copyBtnLabel.textContent = active.copyBtn;
                }
                if (copyIconDefault) {
                    copyIconDefault.hidden = false;
                }
                if (copyIconDone) {
                    copyIconDone.hidden = true;
                }
                if (copyFeedback) {
                    copyFeedback.hidden = true;
                    copyFeedback.textContent = '';
                    copyFeedback.classList.remove('is-success');
                }
            }, 2000);
        }

        if (copyPaymentBtn) {
            copyPaymentBtn.addEventListener('click', function () {
                var payload = copyPaymentBtn.getAttribute('data-copy-text') || COPY_TEXT;
                copyText(payload)
                    .then(function () {
                        showCopyFeedback(false);
                    })
                    .catch(function () {
                        showCopyFeedback(true);
                    });
            });
        }

        applyLanguage('en');
    })();
