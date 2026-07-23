 (function() {
        'use strict';

        // ==================== i18n SYSTEM ====================
        const translations = {
            en: {
                appTitle: 'CyberDecode Pro',
                appSubtitle: 'Next-Gen Base64 & Hex Security Engine',
                inputLabel: 'Input',
                outputLabel: 'Output',
                encodeBtn: 'Encode',
                decodeBtn: 'Decode',
                detecting: '🔍 Detecting...',
                dropZoneText: 'Drag & Drop files here or click to browse',
                dropZoneHint: 'Encode any file to Base64/Hex • Decode Base64/Hex back to binary',
                maxFileSize: 'Max file size: 50 MB',
                historyTitle: 'Session History',
                historyEmpty: 'No actions recorded yet.',
                footerText: '100% Client-Side • Zero Telemetry • Session Memory Only',
                detectedHex: 'Detected: Valid Hex String',
                detectedBase64: 'Detected: Valid Base64',
                detectedURL: 'Detected: URL Encoded',
                detectedText: 'Detected: ASCII/UTF-8 Text',
                detectedBinary: 'Detected: Binary Data',
                unknown: 'Unknown Format',
                confidence: 'Confidence',
                bytes: 'Bytes',
                chars: 'Characters',
                entropy: 'Entropy',
                copied: '✓ Copied!',
                cleared: 'Cleared',
                swapped: 'Swapped',
                decoded: 'Decoded',
                encoded: 'Encoded',
                errorInvalidBase64: 'Invalid Base64 string',
                errorInvalidHex: 'Invalid Hex string',
                errorDecode: 'Decode error',
                errorEncode: 'Encode error',
                mimeDetected: 'MIME detected',
                readyToDownload: 'Ready to download',
                processing: 'Processing...',
                resetSettings: 'Reset All Settings',
                resetSettingsDanger: 'Factory Reset',
                resetConfirmTitle: 'Reset All Settings?',
                resetConfirmDesc: 'This will restore default theme, language, view mode, and clear your session history. This action cannot be undone.',
                resetConfirmBtn: 'Reset All',
                cancelBtn: 'Cancel',
                fileTooLarge: 'File exceeds 50 MB limit',
                fileSizeError: 'File too large. Maximum allowed: 50 MB',
                themeLight: 'Light Mode',
                themeDark: 'Dark Mode',
                downloadTxt: 'Download as TXT',
                downloadJson: 'Download as JSON',
                downloadHex: 'Download as HEX',
                settings: 'Settings',
                resetSuccess: 'Settings reset to default',
                historyCleared: 'History cleared',
            },
            ar: {
                appTitle: 'سايبر ديكود برو',
                appSubtitle: 'محرك الأمان Base64 و Hex من الجيل التالي',
                inputLabel: 'الإدخال',
                outputLabel: 'الإخراج',
                encodeBtn: 'تشفير',
                decodeBtn: 'فك التشفير',
                detecting: '🔍 جارٍ الكشف...',
                dropZoneText: 'اسحب وأفلت الملفات هنا أو انقر للتصفح',
                dropZoneHint: 'تشفير أي ملف إلى Base64/Hex • فك التشفير إلى ملف ثنائي',
                maxFileSize: 'الحد الأقصى لحجم الملف: 50 ميجابايت',
                historyTitle: 'سجل الجلسة',
                historyEmpty: 'لا توجد إجراءات مسجلة بعد.',
                footerText: 'عميل بالكامل • لا توجد اتصالات خارجية • ذاكرة الجلسة فقط',
                detectedHex: 'تم الكشف: سلسلة Hex صالحة',
                detectedBase64: 'تم الكشف: Base64 صالح',
                detectedURL: 'تم الكشف: ترميز URL',
                detectedText: 'تم الكشف: نص ASCII/UTF-8',
                detectedBinary: 'تم الكشف: بيانات ثنائية',
                unknown: 'تنسيق غير معروف',
                confidence: 'نسبة الثقة',
                bytes: 'بايت',
                chars: 'حرف',
                entropy: 'الإنتروبيا',
                copied: '✓ تم النسخ!',
                cleared: 'تم المسح',
                swapped: 'تم التبديل',
                decoded: 'تم فك التشفير',
                encoded: 'تم التشفير',
                errorInvalidBase64: 'سلسلة Base64 غير صالحة',
                errorInvalidHex: 'سلسلة Hex غير صالحة',
                errorDecode: 'خطأ في فك التشفير',
                errorEncode: 'خطأ في التشفير',
                mimeDetected: 'تم الكشف عن نوع MIME',
                readyToDownload: 'جاهز للتنزيل',
                processing: 'جارٍ المعالجة...',
                resetSettings: 'إعادة ضبط جميع الإعدادات',
                resetSettingsDanger: 'إعادة ضبط المصنع',
                resetConfirmTitle: 'إعادة ضبط جميع الإعدادات؟',
                resetConfirmDesc: 'سيؤدي هذا إلى استعادة السمة الافتراضية واللغة وطريقة العرض ومسح سجل الجلسة. لا يمكن التراجع عن هذا الإجراء.',
                resetConfirmBtn: 'إعادة الضبط',
                cancelBtn: 'إلغاء',
                fileTooLarge: 'الملف يتجاوز حد 50 ميجابايت',
                fileSizeError: 'الملف كبير جداً. الحد الأقصى المسموح: 50 ميجابايت',
                themeLight: 'الوضع الفاتح',
                themeDark: 'الوضع المظلم',
                downloadTxt: 'تنزيل كـ TXT',
                downloadJson: 'تنزيل كـ JSON',
                downloadHex: 'تنزيل كـ HEX',
                settings: 'الإعدادات',
                resetSuccess: 'تم إعادة ضبط الإعدادات إلى الوضع الافتراضي',
                historyCleared: 'تم مسح السجل',
            },
            fr: {
                appTitle: 'CyberDecode Pro',
                appSubtitle: 'Moteur de Sécurité Base64 & Hex Nouvelle Génération',
                inputLabel: 'Entrée',
                outputLabel: 'Sortie',
                encodeBtn: 'Encoder',
                decodeBtn: 'Décoder',
                detecting: '🔍 Détection...',
                dropZoneText: 'Glissez-déposez des fichiers ou cliquez pour parcourir',
                dropZoneHint: 'Encoder tout fichier en Base64/Hex • Décoder Base64/Hex en binaire',
                maxFileSize: 'Taille max du fichier : 50 Mo',
                historyTitle: 'Historique de Session',
                historyEmpty: 'Aucune action enregistrée.',
                footerText: '100% Côté Client • Zéro Télémétrie • Mémoire de Session Uniquement',
                detectedHex: 'Détecté : Chaîne Hex valide',
                detectedBase64: 'Détecté : Base64 valide',
                detectedURL: 'Détecté : Encodage URL',
                detectedText: 'Détecté : Texte ASCII/UTF-8',
                detectedBinary: 'Détecté : Données binaires',
                unknown: 'Format Inconnu',
                confidence: 'Confiance',
                bytes: 'Octets',
                chars: 'Caractères',
                entropy: 'Entropie',
                copied: '✓ Copié !',
                cleared: 'Effacé',
                swapped: 'Échangé',
                decoded: 'Décodé',
                encoded: 'Encodé',
                errorInvalidBase64: 'Chaîne Base64 invalide',
                errorInvalidHex: 'Chaîne Hex invalide',
                errorDecode: 'Erreur de décodage',
                errorEncode: 'Erreur d\'encodage',
                mimeDetected: 'MIME détecté',
                readyToDownload: 'Prêt à télécharger',
                processing: 'Traitement en cours...',
                resetSettings: 'Réinitialiser tous les paramètres',
                resetSettingsDanger: 'Réinitialisation d\'usine',
                resetConfirmTitle: 'Réinitialiser tous les paramètres ?',
                resetConfirmDesc: 'Cela rétablira le thème, la langue, le mode d\'affichage par défaut et effacera votre historique. Cette action est irréversible.',
                resetConfirmBtn: 'Réinitialiser',
                cancelBtn: 'Annuler',
                fileTooLarge: 'Le fichier dépasse la limite de 50 Mo',
                fileSizeError: 'Fichier trop volumineux. Maximum autorisé : 50 Mo',
                themeLight: 'Mode Clair',
                themeDark: 'Mode Sombre',
                downloadTxt: 'Télécharger en TXT',
                downloadJson: 'Télécharger en JSON',
                downloadHex: 'Télécharger en HEX',
                settings: 'Paramètres',
                resetSuccess: 'Paramètres réinitialisés par défaut',
                historyCleared: 'Historique effacé',
            },
        };

        function t(key) {
            const lang = appState.currentLang;
            return (translations[lang] && translations[lang][key]) || translations['en'][key] || key;
        }

        function updateAllI18n() {
            document.querySelectorAll('[data-i18n]').forEach(el => {
                const key = el.getAttribute('data-i18n');
                el.textContent = t(key);
            });
            const inputArea = document.getElementById('inputArea');
            if (inputArea) {
                inputArea.placeholder = t('detecting') + ' — ' + t('dropZoneHint');
            }
            updateDetectionUI();
            // Update download button titles
            document.querySelectorAll('.download-group .btn-cyber').forEach(btn => {
                const fmt = btn.getAttribute('data-format');
                if (fmt === 'txt') btn.title = t('downloadTxt');
                else if (fmt === 'json') btn.title = t('downloadJson');
                else if (fmt === 'hex') btn.title = t('downloadHex');
            });
        }

        // ==================== APP STATE ====================
        const appState = {
            currentLang: 'en',
            viewMode: 'raw',
            inputRaw: '',
            outputRaw: '',
            outputBytes: null,
            outputMime: null,
            detectionResult: null,
            history: [],
            debounceTimer: null,
            theme: 'dark', // 'dark' | 'light'
            isProcessing: false,
        };

        // ==================== THEME ====================
        function loadTheme() {
            const saved = localStorage.getItem('cyberdecode_theme');
            if (saved === 'light') {
                appState.theme = 'light';
                document.documentElement.classList.remove('dark');
                document.documentElement.classList.add('light');
            } else {
                appState.theme = 'dark';
                document.documentElement.classList.remove('light');
                document.documentElement.classList.add('dark');
            }
            updateThemeUI();
        }

        function setTheme(theme) {
            appState.theme = theme;
            if (theme === 'light') {
                document.documentElement.classList.remove('dark');
                document.documentElement.classList.add('light');
            } else {
                document.documentElement.classList.remove('light');
                document.documentElement.classList.add('dark');
            }
            localStorage.setItem('cyberdecode_theme', theme);
            updateThemeUI();
        }

        function updateThemeUI() {
            const lightBtn = document.getElementById('themeLightBtn');
            const darkBtn = document.getElementById('themeDarkBtn');
            if (appState.theme === 'light') {
                lightBtn.classList.add('active');
                darkBtn.classList.remove('active');
            } else {
                darkBtn.classList.add('active');
                lightBtn.classList.remove('active');
            }
            // Update i18n for theme buttons (titles)
            lightBtn.title = t('themeLight');
            darkBtn.title = t('themeDark');
        }

        function toggleTheme() {
            setTheme(appState.theme === 'dark' ? 'light' : 'dark');
        }

        // ==================== LANGUAGE ====================
        function loadLanguage() {
            const saved = localStorage.getItem('cyberdecode_lang');
            if (saved && ['en', 'ar', 'fr'].includes(saved)) {
                appState.currentLang = saved;
            } else {
                appState.currentLang = 'en';
            }
            document.getElementById('langSwitcher').value = appState.currentLang;
            applyLanguage(appState.currentLang);
        }

        function applyLanguage(lang) {
            appState.currentLang = lang;
            document.documentElement.lang = lang;
            if (lang === 'ar') {
                document.documentElement.dir = 'rtl';
            } else {
                document.documentElement.dir = 'ltr';
            }
            localStorage.setItem('cyberdecode_lang', lang);
            updateAllI18n();
            lucide.createIcons();
            updateThemeUI();
        }

        // ==================== DETECTION ENGINE ====================
        function detectFormat(input) {
            if (!input || input.trim().length === 0) {
                return { format: 'empty', confidence: 0, label: t('detecting') };
            }
            const trimmed = input.trim();
            const len = trimmed.length;

            const urlPattern = /%[0-9A-Fa-f]{2}/g;
            const urlMatches = trimmed.match(urlPattern);
            const urlRatio = urlMatches ? (urlMatches.length * 3) / len : 0;

            const strippedHex = trimmed.replace(/[\s:,\-\\|]|0x/gi, '');
            const hexPattern = /^[0-9A-Fa-f]+$/;
            const isHexClean = hexPattern.test(strippedHex);
            const hexRatio = strippedHex.length / len;

            const b64Pattern = /^[A-Za-z0-9+/]+=*$/;
            const strippedB64 = trimmed.replace(/\s/g, '');
            const isB64 = b64Pattern.test(strippedB64);
            const b64LenValid = strippedB64.length % 4 === 0;
            const b64PaddingValid = (strippedB64.match(/=+$/) || [''])[0].length <= 2;

            const printableCount = [...trimmed].filter(c => {
                const code = c.charCodeAt(0);
                return (code >= 32 && code <= 126) || code === 9 || code === 10 || code === 13 || code > 127;
            }).length;
            const textRatio = printableCount / [...trimmed].length;

            let scores = [];

            if (urlRatio > 0.15 && urlMatches && urlMatches.length >= 2) {
                scores.push({ format: 'url', score: Math.min(urlRatio * 100, 98), label: t('detectedURL') });
            }

            if (isHexClean && strippedHex.length >= 2 && strippedHex.length % 2 === 0 && hexRatio > 0.85) {
                const hexScore = Math.min(hexRatio * 95 + (strippedHex.length % 2 === 0 ? 5 : 0), 99.8);
                scores.push({ format: 'hex', score: hexScore, label: t('detectedHex') });
            }

            if (isB64 && b64LenValid && b64PaddingValid && strippedB64.length >= 4) {
                const b64Score = Math.min(88 + (b64LenValid ? 6 : 0) + (b64PaddingValid ? 4 : 0), 99.5);
                scores.push({ format: 'base64', score: b64Score, label: t('detectedBase64') });
            }

            if (textRatio > 0.7 && trimmed.length >= 2) {
                const textScore = Math.min(textRatio * 90, 97);
                scores.push({ format: 'text', score: textScore, label: t('detectedText') });
            }

            scores.sort((a, b) => b.score - a.score);

            if (scores.length === 0) {
                return { format: 'unknown', confidence: 0, label: t('unknown'), scores: [] };
            }

            const best = scores[0];
            return {
                format: best.format,
                confidence: best.score,
                label: best.label,
                scores: scores,
            };
        }

        function updateDetectionUI() {
            const result = appState.detectionResult;
            const badge = document.getElementById('detectionBadge');
            const confBadge = document.getElementById('confidenceBadge');

            if (!result || result.format === 'empty') {
                badge.textContent = t('detecting');
                badge.className = 'detection-badge badge-medium';
                confBadge.textContent = '';
                return;
            }

            badge.textContent = result.label;
            if (result.confidence >= 85) {
                badge.className = 'detection-badge badge-high';
            } else if (result.confidence >= 50) {
                badge.className = 'detection-badge badge-medium';
            } else if (result.confidence > 0) {
                badge.className = 'detection-badge badge-low';
            } else {
                badge.className = 'detection-badge badge-error';
            }
            confBadge.textContent = result.confidence > 0 ? `• ${result.confidence.toFixed(1)}% ${t('confidence')}` : '';
        }

        // ==================== ENTROPY ====================
        function calculateEntropy(bytes) {
            if (!bytes || bytes.length === 0) return 0;
            const freq = new Array(256).fill(0);
            for (let i = 0; i < bytes.length; i++) {
                freq[bytes[i]]++;
            }
            let entropy = 0;
            const len = bytes.length;
            for (let i = 0; i < 256; i++) {
                if (freq[i] > 0) {
                    const p = freq[i] / len;
                    entropy -= p * Math.log2(p);
                }
            }
            return entropy;
        }

        function updateMetrics(input, outputBytes) {
            const byteCount = outputBytes ? outputBytes.length : (new TextEncoder().encode(input || '')).length;
            const charCount = input ? [...input].length : 0;
            const entropy = outputBytes ? calculateEntropy(outputBytes) : (input ? calculateEntropy(new TextEncoder()
                .encode(input)) : 0);

            document.getElementById('metricBytes').textContent = `${byteCount.toLocaleString()} B`;
            document.getElementById('metricChars').textContent = `${charCount.toLocaleString()} ${t('chars')}`;
            document.getElementById('metricEntropy').textContent =
                `Entropy: ${entropy.toFixed(2)} bits ${entropy > 7.2 ? '🔐' : entropy > 4.5 ? '📊' : '📝'}`;
            document.getElementById('metricEntropy').title =
                `Shannon Entropy: ${entropy.toFixed(4)} bits/byte\n>7.5 = likely encrypted/compressed\n<4 = likely plain text`;
        }

        // ==================== CHUNKED BASE64 (SAFE FOR LARGE DATA) ====================
        function bytesToBase64Chunked(bytes, chunkSize) {
            chunkSize = chunkSize || 32768; // 32KB chunks
            let result = '';
            for (let i = 0; i < bytes.length; i += chunkSize) {
                const chunk = bytes.slice(i, Math.min(i + chunkSize, bytes.length));
                const binary = Array.from(chunk, b => String.fromCharCode(b)).join('');
                result += btoa(binary);
            }
            return result;
        }

        function base64ToBytesChunked(b64, chunkSize) {
            chunkSize = chunkSize || 32768; // 32KB chunks
            const totalLen = b64.length;
            const chunks = [];
            for (let i = 0; i < totalLen; i += chunkSize) {
                const chunk = b64.slice(i, Math.min(i + chunkSize, totalLen));
                // Ensure chunk length is multiple of 4
                let padded = chunk;
                while (padded.length % 4 !== 0) padded += '=';
                try {
                    const binary = atob(padded);
                    const bytes = new Uint8Array(binary.length);
                    for (let j = 0; j < binary.length; j++) {
                        bytes[j] = binary.charCodeAt(j);
                    }
                    chunks.push(bytes);
                } catch (e) {
                    throw new Error('Invalid Base64 chunk');
                }
            }
            // Concatenate all chunks
            const totalBytes = chunks.reduce((acc, c) => acc + c.length, 0);
            const result = new Uint8Array(totalBytes);
            let offset = 0;
            for (const chunk of chunks) {
                result.set(chunk, offset);
                offset += chunk.length;
            }
            return result;
        }

        // ==================== PROCESSING ENGINE ====================
        function utf8ToBase64(str) {
            const bytes = new TextEncoder().encode(str);
            return bytesToBase64Chunked(bytes);
        }

        function base64ToUtf8(b64) {
            const bytes = base64ToBytesChunked(b64);
            return new TextDecoder().decode(bytes);
        }

        function base64ToBytes(b64) {
            return base64ToBytesChunked(b64);
        }

        function bytesToBase64(bytes) {
            return bytesToBase64Chunked(bytes);
        }

        function textToHex(str) {
            const bytes = new TextEncoder().encode(str);
            return Array.from(bytes, b => b.toString(16).padStart(2, '0')).join('');
        }

        function hexToText(hexStr) {
            const cleaned = hexStr.replace(/[\s:,\-\\|]|0x/gi, '');
            if (cleaned.length % 2 !== 0) throw new Error('Invalid hex length');
            const bytes = new Uint8Array(cleaned.length / 2);
            for (let i = 0; i < cleaned.length; i += 2) {
                bytes[i / 2] = parseInt(cleaned.substring(i, i + 2), 16);
                if (isNaN(bytes[i / 2])) throw new Error('Invalid hex character');
            }
            return new TextDecoder().decode(bytes);
        }

        function hexToBytes(hexStr) {
            const cleaned = hexStr.replace(/[\s:,\-\\|]|0x/gi, '');
            if (cleaned.length % 2 !== 0) throw new Error('Invalid hex length');
            const bytes = new Uint8Array(cleaned.length / 2);
            for (let i = 0; i < cleaned.length; i += 2) {
                bytes[i / 2] = parseInt(cleaned.substring(i, i + 2), 16);
                if (isNaN(bytes[i / 2])) throw new Error('Invalid hex character');
            }
            return bytes;
        }

        function bytesToHex(bytes) {
            return Array.from(bytes, b => b.toString(16).padStart(2, '0')).join('');
        }

        function urlDecode(str) {
            try {
                return decodeURIComponent(str);
            } catch (e) {
                throw new Error('Invalid URL encoding');
            }
        }

        function urlEncode(str) {
            return encodeURIComponent(str);
        }

        // ==================== HEX DUMP ====================
        function generateHexDump(bytes) {
            if (!bytes || bytes.length === 0) return '<span class="offset">(empty)</span>';
            const lines = [];
            const bytesPerLine = 16;
            for (let offset = 0; offset < bytes.length; offset += bytesPerLine) {
                const chunk = bytes.slice(offset, Math.min(offset + bytesPerLine, bytes.length));
                const hexPart = Array.from(chunk, b => b.toString(16).padStart(2, '0')).join(' ');
                const asciiPart = Array.from(chunk, b => (b >= 32 && b <= 126) ? String.fromCharCode(b) : '.')
                    .join('');
                const paddedHex = hexPart.padEnd(bytesPerLine * 3 - 1, ' ');
                lines.push(
                    `<span class="offset">${offset.toString(16).padStart(8, '0')}</span>  <span class="hex-bytes">${paddedHex}</span>  <span class="ascii-col">|${asciiPart}|</span>`
                );
            }
            return lines.join('\n');
        }

        function generateHexDumpPlain(bytes) {
            if (!bytes || bytes.length === 0) return '';
            const lines = [];
            const bytesPerLine = 16;
            for (let offset = 0; offset < bytes.length; offset += bytesPerLine) {
                const chunk = bytes.slice(offset, Math.min(offset + bytesPerLine, bytes.length));
                const hexPart = Array.from(chunk, b => b.toString(16).padStart(2, '0')).join(' ');
                const asciiPart = Array.from(chunk, b => (b >= 32 && b <= 126) ? String.fromCharCode(b) : '.')
                    .join('');
                const paddedHex = hexPart.padEnd(bytesPerLine * 3 - 1, ' ');
                lines.push(
                    `${offset.toString(16).padStart(8, '0')}  ${paddedHex}  |${asciiPart}|`);
            }
            return lines.join('\n');
        }

        function stripDelimiters(str) {
            return str.replace(/[\s:,\-\\|]|0x/gi, '');
        }

        // ==================== MIME DETECTION ====================
        function detectMimeType(bytes) {
            if (!bytes || bytes.length < 4) return null;
            const b = bytes;
            if (b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4E && b[3] === 0x47) return 'image/png';
            if (b[0] === 0xFF && b[1] === 0xD8 && b[2] === 0xFF) return 'image/jpeg';
            if (b[0] === 0x47 && b[1] === 0x49 && b[2] === 0x46 && b[3] === 0x38) return 'image/gif';
            if (b[0] === 0x25 && b[1] === 0x50 && b[2] === 0x44 && b[3] === 0x46) return 'application/pdf';
            if (b[0] === 0x50 && b[1] === 0x4B && b[2] === 0x03 && b[3] === 0x04) return 'application/zip';
            if (b[0] === 0x42 && b[1] === 0x4D) return 'image/bmp';
            if (b[0] === 0x52 && b[1] === 0x49 && b[2] === 0x46 && b[3] === 0x46) return 'image/webp';
            if (b[0] === 0x1F && b[1] === 0x8B) return 'application/gzip';
            if (b[0] === 0x7B && b[1] === 0x22) return 'application/json';
            if (b[0] === 0x3C && b[1] === 0x21) return 'text/html';
            let printable = 0;
            const sampleLen = Math.min(bytes.length, 200);
            for (let i = 0; i < sampleLen; i++) {
                if ((b[i] >= 32 && b[i] <= 126) || b[i] === 9 || b[i] === 10 || b[i] === 13) {
                    printable++;
                }
            }
            if (printable / sampleLen > 0.92) return 'text/plain';
            return 'application/octet-stream';
        }

        function isImageMime(mime) {
            return mime && mime.startsWith('image/');
        }

        function isTextMime(mime) {
            return mime && (mime.startsWith('text/') || mime === 'application/json' || mime === 'application/xml');
        }

        // ==================== PROGRESS ====================
        function showProgress(percent) {
            const container = document.getElementById('progressContainer');
            const bar = document.getElementById('progressBar');
            container.classList.add('active');
            bar.style.width = Math.min(percent, 100) + '%';
            if (percent >= 100) {
                setTimeout(() => {
                    container.classList.remove('active');
                    bar.style.width = '0%';
                }, 400);
            }
        }

        function showSpinner(show, label) {
            const overlay = document.getElementById('spinnerOverlay');
            const labelEl = overlay.querySelector('.spinner-label');
            if (show) {
                if (label) labelEl.textContent = label || t('processing');
                overlay.classList.add('active');
                appState.isProcessing = true;
            } else {
                overlay.classList.remove('active');
                appState.isProcessing = false;
            }
        }

        // ==================== TOAST ====================
        function showToast(msg, type) {
            const existing = document.querySelector('.toast');
            if (existing) existing.remove();
            const toast = document.createElement('div');
            toast.className = 'toast';
            if (type === 'error') toast.classList.add('toast-error');
            if (type === 'warning') toast.classList.add('toast-warning');
            toast.textContent = msg;
            document.body.appendChild(toast);
            setTimeout(() => toast.remove(), 2500);
        }

        // ==================== UI RENDERING ====================
        function showOutputError(msg) {
            const errEl = document.getElementById('outputError');
            errEl.textContent = msg;
            errEl.classList.remove('hidden');
            const outArea = document.getElementById('outputArea');
            outArea.classList.add('error-state');
            setTimeout(() => {
                errEl.classList.add('hidden');
                outArea.classList.remove('error-state');
            }, 4000);
        }

        function showInputError(msg) {
            const errEl = document.getElementById('inputError');
            errEl.textContent = msg;
            errEl.classList.remove('hidden');
            const inArea = document.getElementById('inputArea');
            inArea.classList.add('error-state');
            setTimeout(() => {
                errEl.classList.add('hidden');
                inArea.classList.remove('error-state');
            }, 4000);
        }

        function renderOutput() {
            const outArea = document.getElementById('outputArea');
            const hexView = document.getElementById('hexDumpView');
            const imgPreview = document.getElementById('imagePreview');
            const previewImg = document.getElementById('previewImg');
            const mimeInd = document.getElementById('mimeIndicator');

            outArea.classList.add('hidden');
            hexView.classList.add('hidden');
            imgPreview.classList.add('hidden');
            mimeInd.classList.add('hidden');

            if (appState.outputBytes && isImageMime(appState.outputMime)) {
                const blob = new Blob([appState.outputBytes], { type: appState.outputMime });
                const url = URL.createObjectURL(blob);
                previewImg.src = url;
                imgPreview.classList.remove('hidden');
                mimeInd.textContent = `${t('mimeDetected')}: ${appState.outputMime} • ${appState.outputBytes.length.toLocaleString()} B`;
                mimeInd.classList.remove('hidden');
                const b64 = bytesToBase64(appState.outputBytes);
                outArea.value = b64;
                hexView.innerHTML = generateHexDump(appState.outputBytes);
            } else if (appState.viewMode === 'hexdump' && appState.outputBytes) {
                hexView.innerHTML = generateHexDump(appState.outputBytes);
                hexView.classList.remove('hidden');
                outArea.value = appState.outputRaw || '';
                outArea.classList.remove('hidden');
                if (appState.outputMime) {
                    mimeInd.textContent = `${t('mimeDetected')}: ${appState.outputMime} • ${appState.outputBytes.length.toLocaleString()} B`;
                    mimeInd.classList.remove('hidden');
                }
            } else if (appState.viewMode === 'cleaned' && appState.outputRaw) {
                outArea.value = stripDelimiters(appState.outputRaw);
                outArea.classList.remove('hidden');
                if (appState.outputBytes) {
                    hexView.innerHTML = generateHexDump(appState.outputBytes);
                }
            } else {
                outArea.value = appState.outputRaw || '';
                outArea.classList.remove('hidden');
                if (appState.outputBytes && appState.viewMode === 'raw') {
                    if (appState.outputMime && isTextMime(appState.outputMime)) {
                        try {
                            outArea.value = new TextDecoder().decode(appState.outputBytes);
                        } catch (e) {
                            outArea.value = appState.outputRaw || bytesToBase64(appState.outputBytes);
                        }
                    } else if (!appState.outputMime || appState.outputMime === 'application/octet-stream') {
                        outArea.value = appState.outputRaw || bytesToBase64(appState.outputBytes);
                    }
                    hexView.innerHTML = generateHexDump(appState.outputBytes);
                }
            }
            updateMetrics(appState.inputRaw, appState.outputBytes);
        }

        function setViewMode(mode) {
            appState.viewMode = mode;
            document.getElementById('btnViewRaw').style.borderColor =
                mode === 'raw' ? 'var(--cyan)' : 'var(--border)';
            document.getElementById('btnViewHex').style.borderColor =
                mode === 'hexdump' ? 'var(--cyan)' : 'var(--border)';
            document.getElementById('btnViewClean').style.borderColor =
                mode === 'cleaned' ? 'var(--cyan)' : 'var(--border)';
            document.getElementById('btnViewRaw').style.color = mode === 'raw' ? 'var(--cyan)' : 'var(--text-secondary)';
            document.getElementById('btnViewHex').style.color = mode === 'hexdump' ? 'var(--cyan)' :
                'var(--text-secondary)';
            document.getElementById('btnViewClean').style.color = mode === 'cleaned' ? 'var(--cyan)' :
                'var(--text-secondary)';
            renderOutput();
        }

        // ==================== CORE PROCESSING ====================
        function processData(direction) {
            if (appState.isProcessing) return;
            const input = document.getElementById('inputArea').value;
            appState.inputRaw = input;
            appState.outputBytes = null;
            appState.outputMime = null;
            document.getElementById('inputError').classList.add('hidden');
            document.getElementById('outputError').classList.add('hidden');
            document.getElementById('inputArea').classList.remove('error-state');
            document.getElementById('outputArea').classList.remove('error-state');

            if (!input || input.trim().length === 0) {
                appState.outputRaw = '';
                appState.detectionResult = { format: 'empty', confidence: 0, label: t('detecting'), scores: [] };
                updateDetectionUI();
                renderOutput();
                return;
            }

            const detection = detectFormat(input);
            appState.detectionResult = detection;
            updateDetectionUI();

            showSpinner(true, t('processing'));
            showProgress(10);

            try {
                if (direction === 'encode') {
                    if (detection.format === 'hex' && detection.confidence > 70) {
                        const bytes = hexToBytes(input);
                        appState.outputBytes = bytes;
                        appState.outputMime = detectMimeType(bytes);
                        appState.outputRaw = bytesToBase64(bytes);
                        showProgress(100);
                    } else if (detection.format === 'base64' && detection.confidence > 70) {
                        const bytes = base64ToBytes(input.replace(/\s/g, ''));
                        appState.outputBytes = bytes;
                        appState.outputMime = detectMimeType(bytes);
                        appState.outputRaw = bytesToHex(bytes);
                        showProgress(100);
                    } else if (detection.format === 'url') {
                        const decoded = urlDecode(input);
                        const bytes = new TextEncoder().encode(decoded);
                        appState.outputBytes = bytes;
                        appState.outputMime = 'text/plain';
                        appState.outputRaw = `Base64: ${bytesToBase64(bytes)}\nHex: ${bytesToHex(bytes)}`;
                        showProgress(100);
                    } else {
                        const bytes = new TextEncoder().encode(input);
                        appState.outputBytes = bytes;
                        appState.outputMime = 'text/plain';
                        appState.outputRaw =
                            `Base64: ${utf8ToBase64(input)}\n\nHex: ${textToHex(input)}`;
                        showProgress(100);
                    }
                } else {
                    // Decode
                    if (detection.format === 'base64' && detection.confidence > 40) {
                        const cleaned = input.replace(/\s/g, '');
                        showProgress(30);
                        const bytes = base64ToBytes(cleaned);
                        showProgress(70);
                        appState.outputBytes = bytes;
                        appState.outputMime = detectMimeType(bytes);
                        if (isTextMime(appState.outputMime)) {
                            try {
                                appState.outputRaw = new TextDecoder().decode(bytes);
                            } catch (e) {
                                appState.outputRaw = bytesToHex(bytes);
                            }
                        } else {
                            appState.outputRaw = bytesToBase64(bytes);
                        }
                        showProgress(100);
                    } else if (detection.format === 'hex' && detection.confidence > 40) {
                        showProgress(30);
                        const bytes = hexToBytes(input);
                        showProgress(70);
                        appState.outputBytes = bytes;
                        appState.outputMime = detectMimeType(bytes);
                        if (isTextMime(appState.outputMime)) {
                            try {
                                appState.outputRaw = new TextDecoder().decode(bytes);
                            } catch (e) {
                                appState.outputRaw = bytesToHex(bytes);
                            }
                        } else {
                            appState.outputRaw = bytesToBase64(bytes);
                        }
                        showProgress(100);
                    } else if (detection.format === 'url') {
                        appState.outputRaw = urlDecode(input);
                        const bytes = new TextEncoder().encode(appState.outputRaw);
                        appState.outputBytes = bytes;
                        appState.outputMime = 'text/plain';
                        showProgress(100);
                    } else {
                        try {
                            const cleaned = input.replace(/\s/g, '');
                            if (/^[A-Za-z0-9+/]+=*$/.test(cleaned) && cleaned.length % 4 === 0) {
                                showProgress(30);
                                const bytes = base64ToBytes(cleaned);
                                showProgress(70);
                                appState.outputBytes = bytes;
                                appState.outputMime = detectMimeType(bytes);
                                if (isTextMime(appState.outputMime)) {
                                    appState.outputRaw = new TextDecoder().decode(bytes);
                                } else {
                                    appState.outputRaw = bytesToBase64(bytes);
                                }
                                showProgress(100);
                            } else {
                                throw new Error('Not Base64');
                            }
                        } catch (e1) {
                            try {
                                showProgress(30);
                                const bytes = hexToBytes(input);
                                showProgress(70);
                                appState.outputBytes = bytes;
                                appState.outputMime = detectMimeType(bytes);
                                if (isTextMime(appState.outputMime)) {
                                    appState.outputRaw = new TextDecoder().decode(bytes);
                                } else {
                                    appState.outputRaw = bytesToBase64(bytes);
                                }
                                showProgress(100);
                            } catch (e2) {
                                showOutputError(t('errorDecode') + ': ' + (e1.message || e2.message));
                                appState.outputRaw = '';
                                appState.outputBytes = null;
                                appState.outputMime = null;
                            }
                        }
                    }
                }
                if (appState.outputRaw || appState.outputBytes) {
                    addHistory(direction, input, appState.outputRaw || '(binary data)');
                }
            } catch (err) {
                showOutputError(t('errorDecode') + ': ' + err.message);
                appState.outputRaw = '';
                appState.outputBytes = null;
                appState.outputMime = null;
            }
            renderOutput();
            showSpinner(false);
            showProgress(0);
        }

        // ==================== HISTORY ====================
        function addHistory(direction, inputPreview, outputPreview) {
            const entry = {
                time: new Date().toISOString(),
                direction,
                inputPreview: inputPreview.substring(0, 60) + (inputPreview.length > 60 ? '...' : ''),
                outputPreview: outputPreview.substring(0, 60) + (outputPreview.length > 60 ? '...' : ''),
            };
            appState.history.unshift(entry);
            if (appState.history.length > 50) appState.history.pop();
            renderHistory();
        }

        function renderHistory() {
            const list = document.getElementById('historyList');
            if (appState.history.length === 0) {
                list.innerHTML = `<p class="text-[10px] sm:text-xs text-text-muted italic">${t('historyEmpty')}</p>`;
                return;
            }
            list.innerHTML = appState.history.map((h, i) => `
            <div class="history-item" onclick="app.restoreHistory(${i})" title="Click to restore input">
              <span class="text-accent-cyan font-semibold">${h.direction === 'encode' ? '🔒' : '🔓'} ${h.direction.toUpperCase()}</span>
              <span class="text-text-muted mx-1">|</span>
              <span>${escapeHTML(h.inputPreview)}</span>
              <span class="text-text-muted mx-1">→</span>
              <span>${escapeHTML(h.outputPreview)}</span>
              <span class="text-text-muted ml-2 text-[9px]">${new Date(h.time).toLocaleTimeString()}</span>
            </div>
          `).join('');
        }

        function escapeHTML(str) {
            const div = document.createElement('div');
            div.textContent = str;
            return div.innerHTML;
        }

        function restoreHistory(index) {
            if (appState.history[index]) {
                document.getElementById('inputArea').value = appState.history[index].inputPreview;
                appState.inputRaw = appState.history[index].inputPreview;
                processData(appState.history[index].direction);
                showToast('Input restored from history');
            }
        }

        function clearHistory() {
            appState.history = [];
            renderHistory();
            showToast(t('historyCleared'));
        }

        // ==================== SWAP / CLEAR ====================
        function swapPanes() {
            const inputArea = document.getElementById('inputArea');
            const currentInput = inputArea.value;
            const currentOutput = document.getElementById('outputArea').value ||
                (appState.outputBytes ? bytesToBase64(appState.outputBytes) : '');
            inputArea.value = currentOutput;
            appState.inputRaw = currentOutput;
            document.getElementById('outputArea').value = '';
            appState.outputRaw = '';
            appState.outputBytes = null;
            appState.outputMime = null;
            appState.detectionResult = detectFormat(currentOutput);
            updateDetectionUI();
            renderOutput();
            showToast(t('swapped'));
        }

        function clearInput() {
            document.getElementById('inputArea').value = '';
            document.getElementById('outputArea').value = '';
            appState.inputRaw = '';
            appState.outputRaw = '';
            appState.outputBytes = null;
            appState.outputMime = null;
            appState.detectionResult = { format: 'empty', confidence: 0, label: t('detecting'), scores: [] };
            document.getElementById('inputError').classList.add('hidden');
            document.getElementById('outputError').classList.add('hidden');
            document.getElementById('inputArea').classList.remove('error-state');
            document.getElementById('outputArea').classList.remove('error-state');
            document.getElementById('hexDumpView').classList.add('hidden');
            document.getElementById('imagePreview').classList.add('hidden');
            document.getElementById('mimeIndicator').classList.add('hidden');
            updateDetectionUI();
            updateMetrics('', null);
            renderOutput();
            showToast(t('cleared'));
        }

        // ==================== COPY ====================
        function copyOutput() {
            let textToCopy = '';
            if (appState.outputBytes && isImageMime(appState.outputMime)) {
                textToCopy = bytesToBase64(appState.outputBytes);
            } else if (appState.viewMode === 'hexdump' && appState.outputBytes) {
                textToCopy = generateHexDumpPlain(appState.outputBytes);
            } else {
                textToCopy = document.getElementById('outputArea').value || appState.outputRaw || '';
            }
            if (!textToCopy && appState.outputBytes) {
                textToCopy = bytesToBase64(appState.outputBytes);
            }
            if (textToCopy) {
                navigator.clipboard.writeText(textToCopy).then(() => {
                    showToast(t('copied'));
                }).catch(() => {
                    const ta = document.createElement('textarea');
                    ta.value = textToCopy;
                    ta.style.position = 'fixed';
                    ta.style.left = '-9999px';
                    document.body.appendChild(ta);
                    ta.select();
                    document.execCommand('copy');
                    document.body.removeChild(ta);
                    showToast(t('copied'));
                });
            }
        }

        // ==================== DOWNLOAD MULTI-FORMAT ====================
        function downloadOutput(format) {
            if (appState.isProcessing) return;

            // Update active download button
            document.querySelectorAll('.download-group .btn-cyber').forEach(btn => {
                btn.classList.remove('active-dl');
            });
            const activeBtn = document.querySelector(`.download-group .btn-cyber[data-format="${format}"]`);
            if (activeBtn) activeBtn.classList.add('active-dl');

            let blob;
            let filename;

            const baseName = 'cyberdecode_output';

            if (format === 'txt') {
                let content = appState.outputRaw || (appState.outputBytes ? bytesToBase64(appState.outputBytes) : '');
                if (!content) {
                    showOutputError('No output to download');
                    return;
                }
                blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
                filename = `${baseName}.txt`;
            } else if (format === 'json') {
                const data = {
                    timestamp: new Date().toISOString(),
                    format: appState.detectionResult ? appState.detectionResult.format : 'unknown',
                    confidence: appState.detectionResult ? appState.detectionResult.confidence : 0,
                    inputLength: appState.inputRaw ? appState.inputRaw.length : 0,
                    outputLength: appState.outputRaw ? appState.outputRaw.length : (appState.outputBytes ? appState
                        .outputBytes.length : 0),
                    mime: appState.outputMime || null,
                    output: appState.outputRaw || (appState.outputBytes ? bytesToBase64(appState.outputBytes) : ''),
                    hexDump: appState.outputBytes ? generateHexDumpPlain(appState.outputBytes) : null,
                };
                const jsonStr = JSON.stringify(data, null, 2);
                blob = new Blob([jsonStr], { type: 'application/json;charset=utf-8' });
                filename = `${baseName}.json`;
            } else if (format === 'hex') {
                let content = '';
                if (appState.outputBytes) {
                    content = generateHexDumpPlain(appState.outputBytes);
                } else if (appState.outputRaw) {
                    try {
                        const bytes = new TextEncoder().encode(appState.outputRaw);
                        content = generateHexDumpPlain(bytes);
                    } catch (e) {
                        content = 'Unable to generate hex dump';
                    }
                }
                if (!content) {
                    showOutputError('No output to download');
                    return;
                }
                blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
                filename = `${baseName}.hex`;
            } else {
                showOutputError('Unknown format');
                return;
            }

            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = filename;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
            showToast(`Downloaded: ${filename}`);
        }

        // ==================== RESET SETTINGS ====================
        function resetAllSettings() {
            // Show confirmation modal
            document.getElementById('confirmModal').classList.add('active');
        }

        function performReset() {
            // Reset theme to dark
            setTheme('dark');
            // Reset language to English
            applyLanguage('en');
            document.getElementById('langSwitcher').value = 'en';
            // Reset view mode to raw
            setViewMode('raw');
            // Clear history
            appState.history = [];
            renderHistory();
            // Clear input/output
            clearInput();
            // Close modal
            document.getElementById('confirmModal').classList.remove('active');
            showToast(t('resetSuccess'));
        }

        // ==================== FILE HANDLING ====================
        const MAX_FILE_SIZE = 50 * 1024 * 1024; // 50 MB

        function handleFile(file) {
            if (!file) return;

            if (file.size > MAX_FILE_SIZE) {
                showToast(t('fileTooLarge') + ' (50 MB)', 'error');
                showToast(t('fileSizeError'), 'error');
                return;
            }

            showSpinner(true, t('processing'));
            showProgress(10);

            const reader = new FileReader();
            reader.onload = function(e) {
                try {
                    const arrayBuffer = e.target.result;
                    const bytes = new Uint8Array(arrayBuffer);
                    showProgress(50);
                    const b64 = bytesToBase64(bytes);
                    showProgress(70);
                    const hex = bytesToHex(bytes);
                    showProgress(85);
                    document.getElementById('inputArea').value =
                        `--- File: ${file.name} (${file.size.toLocaleString()} bytes) ---\nBase64:\n${b64}\n\nHex:\n${hex}`;
                    appState.inputRaw = document.getElementById('inputArea').value;
                    appState.detectionResult = { format: 'base64', confidence: 99.5, label: t('detectedBase64'),
                        scores: [{ format: 'base64', score: 99.5, label: t('detectedBase64') }] };
                    updateDetectionUI();
                    appState.outputBytes = bytes;
                    appState.outputMime = file.type || detectMimeType(bytes);
                    appState.outputRaw = b64;
                    showProgress(100);
                    renderOutput();
                    addHistory('encode (file)', file.name, b64.substring(0, 60) + '...');
                    showToast(`File loaded: ${file.name}`);
                } catch (err) {
                    showToast('Error processing file: ' + err.message, 'error');
                } finally {
                    showSpinner(false);
                    setTimeout(() => showProgress(0), 300);
                }
            };
            reader.onerror = function() {
                showToast('Error reading file', 'error');
                showSpinner(false);
                showProgress(0);
            };
            reader.readAsArrayBuffer(file);
        }

        function setupFileHandling() {
            const dropZone = document.getElementById('dropZone');
            const fileInput = document.getElementById('fileInput');

            dropZone.addEventListener('click', () => fileInput.click());
            fileInput.addEventListener('change', (e) => {
                if (e.target.files && e.target.files[0]) {
                    handleFile(e.target.files[0]);
                    fileInput.value = '';
                }
            });

            dropZone.addEventListener('dragover', (e) => {
                e.preventDefault();
                e.stopPropagation();
                dropZone.classList.add('drag-over');
            });
            dropZone.addEventListener('dragleave', (e) => {
                e.preventDefault();
                e.stopPropagation();
                dropZone.classList.remove('drag-over');
            });
            dropZone.addEventListener('drop', (e) => {
                e.preventDefault();
                e.stopPropagation();
                dropZone.classList.remove('drag-over');
                if (e.dataTransfer.files && e.dataTransfer.files[0]) {
                    handleFile(e.dataTransfer.files[0]);
                }
            });

            dropZone.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    fileInput.click();
                }
            });
        }

        // ==================== KEYBOARD SHORTCUTS ====================
        function setupKeyboardShortcuts() {
            document.addEventListener('keydown', (e) => {
                if (e.ctrlKey && e.key === 'Enter') {
                    e.preventDefault();
                    swapPanes();
                }
                if (e.key === 'Escape' && document.activeElement === document.getElementById('inputArea')) {
                    e.preventDefault();
                    clearInput();
                }
                if (e.ctrlKey && e.shiftKey && e.key === 'C') {
                    e.preventDefault();
                    copyOutput();
                }
                if (e.key === 'Escape') {
                    const modal = document.getElementById('confirmModal');
                    if (modal.classList.contains('active')) {
                        modal.classList.remove('active');
                    }
                    const menu = document.getElementById('settingsMenu');
                    if (menu.classList.contains('open')) {
                        menu.classList.remove('open');
                    }
                }
            });
        }

        // ==================== REAL-TIME INPUT ====================
        function setupRealTimeProcessing() {
            const inputArea = document.getElementById('inputArea');
            inputArea.addEventListener('input', () => {
                const val = inputArea.value;
                appState.inputRaw = val;
                clearTimeout(appState.debounceTimer);
                appState.debounceTimer = setTimeout(() => {
                    appState.detectionResult = detectFormat(val);
                    updateDetectionUI();
                    updateMetrics(val, appState.outputBytes);
                }, 200);
            });
        }

        // ==================== SETTINGS DROPDOWN ====================
        function setupSettingsDropdown() {
            const toggle = document.getElementById('settingsToggle');
            const menu = document.getElementById('settingsMenu');

            toggle.addEventListener('click', (e) => {
                e.stopPropagation();
                menu.classList.toggle('open');
            });

            document.addEventListener('click', (e) => {
                if (!toggle.contains(e.target) && !menu.contains(e.target)) {
                    menu.classList.remove('open');
                }
            });

            document.getElementById('resetSettingsBtn').addEventListener('click', () => {
                menu.classList.remove('open');
                resetAllSettings();
            });

            document.getElementById('resetSettingsDanger').addEventListener('click', () => {
                menu.classList.remove('open');
                resetAllSettings();
            });

            document.getElementById('confirmResetBtn').addEventListener('click', performReset);
            document.getElementById('cancelResetBtn').addEventListener('click', () => {
                document.getElementById('confirmModal').classList.remove('active');
            });

            // Close modal on backdrop click
            document.getElementById('confirmModal').addEventListener('click', (e) => {
                if (e.target === e.currentTarget) {
                    e.currentTarget.classList.remove('active');
                }
            });
        }

        // ==================== INIT ====================
        function init() {
            loadTheme();
            loadLanguage();
            setupFileHandling();
            setupKeyboardShortcuts();
            setupRealTimeProcessing();
            setupSettingsDropdown();
            setViewMode('raw');
            updateMetrics('', null);
            renderHistory();
            lucide.createIcons();

            // Theme toggle buttons
            document.getElementById('themeLightBtn').addEventListener('click', () => setTheme('light'));
            document.getElementById('themeDarkBtn').addEventListener('click', () => setTheme('dark'));

            appState.detectionResult = { format: 'empty', confidence: 0, label: t('detecting'), scores: [] };
            updateDetectionUI();

            // Update download button titles
            document.querySelectorAll('.download-group .btn-cyber').forEach(btn => {
                const fmt = btn.getAttribute('data-format');
                if (fmt === 'txt') btn.title = t('downloadTxt');
                else if (fmt === 'json') btn.title = t('downloadJson');
                else if (fmt === 'hex') btn.title = t('downloadHex');
            });

            console.log('%c🛡️ CyberDecode Pro %cInitialized %c| %c100% Client-Side %c| %cZero Telemetry %c| %cSession Memory Only',
                'color:#00e5ff;font-weight:bold;font-size:14px;',
                'color:#00e676;',
                'color:#8899b4;',
                'color:#ffab40;',
                'color:#8899b4;',
                'color:#ff5252;',
                'color:#8899b4;',
                'color:#5a6d80;');
            console.log('%c🔐 All data stays in your browser. No external calls ever.',
                'color:#e2e8f0;font-style:italic;');
            console.log('%c🌓 Theme: ' + appState.theme + ' | 🌐 Lang: ' + appState.currentLang,
                'color:#8899b4;');
        }

        // ==================== PUBLIC API ====================
        window.app = {
            processData,
            swapPanes,
            clearInput,
            copyOutput,
            downloadOutput,
            setViewMode,
            clearHistory,
            restoreHistory,
            resetAllSettings,
            performReset,
            getState: () => appState,
        };

        document.addEventListener('DOMContentLoaded', init);

        document.getElementById('langSwitcher').addEventListener('change', function() {
            applyLanguage(this.value);
        });

    })();
