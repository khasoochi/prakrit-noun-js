/**
 * Aksharamukha Converter - Harvard-Kyoto ↔ Devanagari
 * A comprehensive JavaScript library for bidirectional transliteration
 * between Harvard-Kyoto (HK) and Devanagari scripts
 *
 * Based on: https://github.com/paramsiddharth/aksharamukha.js
 * Author: Comprehensive implementation for Prakrit
 * License: MIT
 */

const AksharamukhaConverter = (() => {
  'use strict';

  // ============================================================================
  // MAPPING TABLES
  // ============================================================================

  /**
   * Harvard-Kyoto to Devanagari Vowel Mappings
   * Order matters: longer patterns must come first
   */
  const HK_TO_DEV_VOWELS = [
    // Independent vowels (longer patterns first)
    ['ai', 'ऐ'],
    ['au', 'औ'],
    ['A', 'आ'],
    ['I', 'ई'],
    ['U', 'ऊ'],
    ['a', 'अ'],
    ['i', 'इ'],
    ['u', 'उ'],
    ['e', 'ए'],
    ['o', 'ओ'],

    // Vocalic R and L (rare in Prakrit, but included for completeness)
    ['RR', 'ॠ'],
    ['lRR', 'ॡ'],
    ['R', 'ऋ'],
    ['lR', 'ऌ'],
  ];

  /**
   * Harvard-Kyoto to Devanagari Vowel Signs (matras)
   * Used after consonants
   */
  const HK_TO_DEV_VOWEL_SIGNS = [
    ['ai', 'ै'],
    ['au', 'ौ'],
    ['A', 'ा'],
    ['I', 'ी'],
    ['U', 'ू'],
    ['i', 'ि'],
    ['u', 'ु'],
    ['e', 'े'],
    ['o', 'ो'],
    ['RR', 'ॄ'],
    ['lRR', 'ॣ'],
    ['R', 'ृ'],
    ['lR', 'ॢ'],
  ];

  /**
   * Harvard-Kyoto to Devanagari Consonant Mappings
   * Order matters: longer patterns (kh, gh, etc.) must come first
   */
  const HK_TO_DEV_CONSONANTS = [
    // Aspirated consonants (must come before single consonants)
    ['kh', 'ख'],
    ['gh', 'घ'],
    ['ch', 'छ'],
    ['jh', 'झ'],
    ['Th', 'ठ'],
    ['Dh', 'ढ'],
    ['th', 'थ'],
    ['dh', 'ध'],
    ['ph', 'फ'],
    ['bh', 'भ'],

    // Velars
    ['k', 'क'],
    ['g', 'ग'],
    ['G', 'ङ'],  // Anusvara variant

    // Palatals
    ['c', 'च'],
    ['j', 'ज'],
    ['J', 'ञ'],  // Palatal nasal

    // Retroflexes
    ['T', 'ट'],
    ['D', 'ड'],
    ['N', 'ण'],

    // Dentals
    ['t', 'त'],
    ['d', 'द'],
    ['n', 'न'],

    // Labials
    ['p', 'प'],
    ['b', 'ब'],
    ['m', 'म'],

    // Semivowels
    ['y', 'य'],
    ['r', 'र'],
    ['l', 'ल'],
    ['v', 'व'],

    // Sibilants
    ['z', 'ज़'],  // Prakrit sometimes uses this
    ['s', 'स'],
    ['S', 'श'],  // Rare in Prakrit

    // Aspirate
    ['h', 'ह'],
  ];

  /**
   * Special characters and diacritics
   */
  const HK_TO_DEV_SPECIAL = [
    ['M', 'ं'],   // Anusvara
    ['H', 'ः'],   // Visarga (rare in Prakrit)
    ['~', 'ँ'],   // Chandrabindu
    ['.', '।'],   // Danda (sentence end)
    ['..', '॥'],  // Double Danda
  ];

  /**
   * Devanagari to Harvard-Kyoto Vowel Mappings
   */
  const DEV_TO_HK_VOWELS = [
    ['ऐ', 'ai'],
    ['औ', 'au'],
    ['आ', 'A'],
    ['ई', 'I'],
    ['ऊ', 'U'],
    ['अ', 'a'],
    ['इ', 'i'],
    ['उ', 'u'],
    ['ए', 'e'],
    ['ओ', 'o'],
    ['ॠ', 'RR'],
    ['ॡ', 'lRR'],
    ['ऋ', 'R'],
    ['ऌ', 'lR'],
  ];

  /**
   * Devanagari to Harvard-Kyoto Vowel Signs (matras)
   */
  const DEV_TO_HK_VOWEL_SIGNS = [
    ['ै', 'ai'],
    ['ौ', 'au'],
    ['ा', 'A'],
    ['ी', 'I'],
    ['ू', 'U'],
    ['ि', 'i'],
    ['ु', 'u'],
    ['े', 'e'],
    ['ो', 'o'],
    ['ॄ', 'RR'],
    ['ॣ', 'lRR'],
    ['ृ', 'R'],
    ['ॢ', 'lR'],
  ];

  /**
   * Devanagari to Harvard-Kyoto Consonant Mappings
   */
  const DEV_TO_HK_CONSONANTS = [
    // Aspirated consonants
    ['ख', 'kh'],
    ['घ', 'gh'],
    ['छ', 'ch'],
    ['झ', 'jh'],
    ['ठ', 'Th'],
    ['ढ', 'Dh'],
    ['थ', 'th'],
    ['ध', 'dh'],
    ['फ', 'ph'],
    ['भ', 'bh'],

    // Velars
    ['क', 'k'],
    ['ग', 'g'],
    ['ङ', 'G'],

    // Palatals
    ['च', 'c'],
    ['ज', 'j'],
    ['ञ', 'J'],

    // Retroflexes
    ['ट', 'T'],
    ['ड', 'D'],
    ['ण', 'N'],

    // Dentals
    ['त', 't'],
    ['द', 'd'],
    ['न', 'n'],

    // Labials
    ['प', 'p'],
    ['ब', 'b'],
    ['म', 'm'],

    // Semivowels
    ['य', 'y'],
    ['र', 'r'],
    ['ल', 'l'],
    ['व', 'v'],

    // Sibilants
    ['ज़', 'z'],
    ['स', 's'],
    ['श', 'S'],

    // Aspirate
    ['ह', 'h'],
  ];

  /**
   * Devanagari to Harvard-Kyoto Special Characters
   */
  const DEV_TO_HK_SPECIAL = [
    ['ं', 'M'],
    ['ः', 'H'],
    ['ँ', '~'],
    ['।', '.'],
    ['॥', '..'],
    ['्', ''],     // Virama (halant) - removes inherent 'a'
  ];

  // Unicode ranges
  const DEVANAGARI_RANGE = /[\u0900-\u097F]/;
  const VIRAMA = '्';
  const DEVANAGARI_DIGITS = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'];
  const WESTERN_DIGITS = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];

  // ============================================================================
  // UTILITY FUNCTIONS
  // ============================================================================

  /**
   * Detect the script of the input text
   * @param {string} text - Input text
   * @returns {string} - 'Devanagari' or 'HK' or 'Mixed'
   */
  function detectScript(text) {
    if (!text) return 'Unknown';

    const hasDevanagari = DEVANAGARI_RANGE.test(text);
    const hasLatin = /[a-zA-Z]/.test(text);

    if (hasDevanagari && !hasLatin) return 'Devanagari';
    if (hasLatin && !hasDevanagari) return 'HK';
    if (hasDevanagari && hasLatin) return 'Mixed';

    return 'Unknown';
  }

  /**
   * Check if a character is a consonant in HK scheme
   * @param {string} char - Character to check
   * @returns {boolean}
   */
  function isHKConsonant(char) {
    return HK_TO_DEV_CONSONANTS.some(([hk]) => char === hk || char === hk[0]);
  }

  /**
   * Check if a character is a vowel in HK scheme
   * @param {string} char - Character to check
   * @returns {boolean}
   */
  function isHKVowel(char) {
    return HK_TO_DEV_VOWELS.some(([hk]) => char === hk || char === hk[0]);
  }

  /**
   * Check if a character is a Devanagari consonant
   * @param {string} char - Character to check
   * @returns {boolean}
   */
  function isDevanagariConsonant(char) {
    return DEV_TO_HK_CONSONANTS.some(([dev]) => char === dev);
  }

  /**
   * Check if a character is a Devanagari vowel
   * @param {string} char - Character to check
   * @returns {boolean}
   */
  function isDevanagariVowel(char) {
    return DEV_TO_HK_VOWELS.some(([dev]) => char === dev);
  }

  // ============================================================================
  // HARVARD-KYOTO TO DEVANAGARI CONVERSION
  // ============================================================================

  /**
   * Convert Harvard-Kyoto to Devanagari
   * @param {string} text - Input text in Harvard-Kyoto
   * @returns {string} - Output text in Devanagari
   */
  function harvardKyotoToDevanagari(text) {
    if (!text) return '';

    let result = '';
    let i = 0;

    while (i < text.length) {
      let matched = false;

      // Try to match special characters first (including numbers)
      for (const [hk, dev] of HK_TO_DEV_SPECIAL) {
        if (text.substr(i, hk.length) === hk) {
          result += dev;
          i += hk.length;
          matched = true;
          break;
        }
      }
      if (matched) continue;

      // Convert Western digits to Devanagari digits (optional)
      const digitIndex = WESTERN_DIGITS.indexOf(text[i]);
      if (digitIndex !== -1) {
        result += DEVANAGARI_DIGITS[digitIndex];
        i++;
        continue;
      }

      // Try to match consonant + vowel combinations
      let consonantMatched = false;
      let consonantLength = 0;
      let devanagariConsonant = '';

      // Try to match consonant (longer patterns first)
      for (const [hk, dev] of HK_TO_DEV_CONSONANTS) {
        if (text.substr(i, hk.length) === hk) {
          devanagariConsonant = dev;
          consonantLength = hk.length;
          consonantMatched = true;
          break;
        }
      }

      if (consonantMatched) {
        let vowelMatched = false;
        let vowelLength = 0;
        let vowelSign = '';

        // Try to match vowel sign after consonant
        for (const [hk, sign] of HK_TO_DEV_VOWEL_SIGNS) {
          if (text.substr(i + consonantLength, hk.length) === hk) {
            vowelSign = sign;
            vowelLength = hk.length;
            vowelMatched = true;
            break;
          }
        }

        if (vowelMatched) {
          result += devanagariConsonant + vowelSign;
          i += consonantLength + vowelLength;
        } else {
          // Check if next character is another consonant (conjunct)
          let isConjunct = false;
          for (const [hk] of HK_TO_DEV_CONSONANTS) {
            if (text.substr(i + consonantLength, hk.length) === hk) {
              isConjunct = true;
              break;
            }
          }

          // Check for special characters that indicate no inherent 'a'
          const nextChar = text[i + consonantLength];
          if (isConjunct || nextChar === 'M' || nextChar === 'H' || nextChar === '~') {
            result += devanagariConsonant + VIRAMA;
          } else {
            // Inherent 'a' is present
            result += devanagariConsonant;
          }
          i += consonantLength;
        }
        continue;
      }

      // Try to match independent vowel
      for (const [hk, dev] of HK_TO_DEV_VOWELS) {
        if (text.substr(i, hk.length) === hk) {
          result += dev;
          i += hk.length;
          matched = true;
          break;
        }
      }
      if (matched) continue;

      // If nothing matched, copy the character as-is
      result += text[i];
      i++;
    }

    return result;
  }

  // ============================================================================
  // DEVANAGARI TO HARVARD-KYOTO CONVERSION
  // ============================================================================

  /**
   * Convert Devanagari to Harvard-Kyoto
   * @param {string} text - Input text in Devanagari
   * @returns {string} - Output text in Harvard-Kyoto
   */
  function devanagariToHarvardKyoto(text) {
    if (!text) return '';

    let result = '';
    let i = 0;

    while (i < text.length) {
      let matched = false;

      // Try to match special characters first
      for (const [dev, hk] of DEV_TO_HK_SPECIAL) {
        if (text.substr(i, dev.length) === dev) {
          result += hk;
          i += dev.length;
          matched = true;
          break;
        }
      }
      if (matched) continue;

      // Convert Devanagari digits to Western digits (optional)
      const digitIndex = DEVANAGARI_DIGITS.indexOf(text[i]);
      if (digitIndex !== -1) {
        result += WESTERN_DIGITS[digitIndex];
        i++;
        continue;
      }

      // Try to match consonant + vowel sign combinations
      let consonantMatched = false;
      let consonantLength = 0;
      let hkConsonant = '';

      for (const [dev, hk] of DEV_TO_HK_CONSONANTS) {
        if (text.substr(i, dev.length) === dev) {
          hkConsonant = hk;
          consonantLength = dev.length;
          consonantMatched = true;
          break;
        }
      }

      if (consonantMatched) {
        let hasVirama = false;
        let vowelSignMatched = false;
        let vowelSignLength = 0;
        let hkVowel = '';

        // Check for virama (halant)
        if (text[i + consonantLength] === VIRAMA) {
          hasVirama = true;
          result += hkConsonant;
          i += consonantLength + 1;
          continue;
        }

        // Try to match vowel sign after consonant
        for (const [dev, hk] of DEV_TO_HK_VOWEL_SIGNS) {
          if (text.substr(i + consonantLength, dev.length) === dev) {
            hkVowel = hk;
            vowelSignLength = dev.length;
            vowelSignMatched = true;
            break;
          }
        }

        if (vowelSignMatched) {
          result += hkConsonant + hkVowel;
          i += consonantLength + vowelSignLength;
        } else {
          // No vowel sign means inherent 'a'
          result += hkConsonant + 'a';
          i += consonantLength;
        }
        continue;
      }

      // Try to match independent vowel
      for (const [dev, hk] of DEV_TO_HK_VOWELS) {
        if (text.substr(i, dev.length) === dev) {
          result += hk;
          i += dev.length;
          matched = true;
          break;
        }
      }
      if (matched) continue;

      // If nothing matched, copy the character as-is
      result += text[i];
      i++;
    }

    return result;
  }

  // ============================================================================
  // BIDIRECTIONAL CONVERSION
  // ============================================================================

  /**
   * Convert text between Harvard-Kyoto and Devanagari (auto-detect)
   * @param {string} text - Input text
   * @param {string} targetScript - Target script ('Devanagari', 'HK', or 'auto')
   * @returns {object} - {output: string, sourceScript: string, targetScript: string}
   */
  function convert(text, targetScript = 'auto') {
    if (!text) {
      return { output: '', sourceScript: 'Unknown', targetScript: 'Unknown' };
    }

    const sourceScript = detectScript(text);
    let output = '';
    let finalTarget = targetScript;

    if (targetScript === 'auto') {
      // Auto-detect target based on source
      if (sourceScript === 'Devanagari') {
        finalTarget = 'HK';
        output = devanagariToHarvardKyoto(text);
      } else if (sourceScript === 'HK') {
        finalTarget = 'Devanagari';
        output = harvardKyotoToDevanagari(text);
      } else {
        // Mixed or unknown
        output = text;
        finalTarget = 'Unknown';
      }
    } else {
      // Explicit target specified
      if (targetScript === 'Devanagari') {
        output = harvardKyotoToDevanagari(text);
      } else if (targetScript === 'HK') {
        output = devanagariToHarvardKyoto(text);
      } else {
        output = text;
      }
    }

    return {
      output,
      sourceScript,
      targetScript: finalTarget
    };
  }

  // ============================================================================
  // PUBLIC API
  // ============================================================================

  return {
    // Main conversion functions
    toDevanagari: harvardKyotoToDevanagari,
    toHarvardKyoto: devanagariToHarvardKyoto,
    convert,

    // Utility functions
    detectScript,
    isHKConsonant,
    isHKVowel,
    isDevanagariConsonant,
    isDevanagariVowel,

    // Constants (for advanced usage)
    VIRAMA,
    HK_TO_DEV_VOWELS,
    HK_TO_DEV_CONSONANTS,
    DEV_TO_HK_VOWELS,
    DEV_TO_HK_CONSONANTS,
  };
})();

// Export for Node.js (if available)
if (typeof module !== 'undefined' && module.exports) {
  module.exports = AksharamukhaConverter;
}

// Export for browser global
if (typeof window !== 'undefined') {
  window.AksharamukhaConverter = AksharamukhaConverter;
}
