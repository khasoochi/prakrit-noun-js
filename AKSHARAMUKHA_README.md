# Aksharamukha Converter - Harvard-Kyoto ↔ Devanagari

A comprehensive JavaScript library for bidirectional transliteration between Harvard-Kyoto (HK) and Devanagari scripts, specifically optimized for Prakrit and Sanskrit texts.

## 🌟 Features

- **Bidirectional Conversion**: Convert from Harvard-Kyoto to Devanagari and vice versa
- **Auto-detection**: Automatically detect source script
- **Comprehensive Mappings**: Supports all standard vowels, consonants, conjuncts, and special characters
- **Zero Dependencies**: Pure JavaScript implementation
- **Browser & Node.js Compatible**: Works in both environments
- **Prakrit-Optimized**: Special attention to Prakrit phonology and orthography

## 📦 Installation

### Browser (CDN or Local)

```html
<script src="aksharamukha-converter.js"></script>
<script>
  // Now you can use AksharamukhaConverter
  const devanagari = AksharamukhaConverter.toDevanagari('namaste');
  console.log(devanagari); // नमस्ते
</script>
```

### Node.js

```javascript
const AksharamukhaConverter = require('./aksharamukha-converter.js');

const devanagari = AksharamukhaConverter.toDevanagari('namaste');
console.log(devanagari); // नमस्ते
```

## 🚀 Quick Start

### Basic Usage

```javascript
// Harvard-Kyoto to Devanagari
const dev1 = AksharamukhaConverter.toDevanagari('namaste');
console.log(dev1); // नमस्ते

const dev2 = AksharamukhaConverter.toDevanagari('prakRta');
console.log(dev2); // प्रकृत

// Devanagari to Harvard-Kyoto
const hk1 = AksharamukhaConverter.toHarvardKyoto('नमस्ते');
console.log(hk1); // namaste

const hk2 = AksharamukhaConverter.toHarvardKyoto('प्रकृत');
console.log(hk2); // prakRta
```

### Auto-detection

```javascript
// Auto-detect and convert
const result1 = AksharamukhaConverter.convert('namaste', 'auto');
console.log(result1);
// {
//   output: 'नमस्ते',
//   sourceScript: 'HK',
//   targetScript: 'Devanagari'
// }

const result2 = AksharamukhaConverter.convert('नमस्ते', 'auto');
console.log(result2);
// {
//   output: 'namaste',
//   sourceScript: 'Devanagari',
//   targetScript: 'HK'
// }
```

### Script Detection

```javascript
const script1 = AksharamukhaConverter.detectScript('namaste');
console.log(script1); // 'HK'

const script2 = AksharamukhaConverter.detectScript('नमस्ते');
console.log(script2); // 'Devanagari'

const script3 = AksharamukhaConverter.detectScript('hello नमस्ते');
console.log(script3); // 'Mixed'
```

## 📖 API Reference

### Main Conversion Functions

#### `toDevanagari(text)`
Converts Harvard-Kyoto text to Devanagari.

**Parameters:**
- `text` (string): Input text in Harvard-Kyoto format

**Returns:**
- (string): Output text in Devanagari script

**Example:**
```javascript
AksharamukhaConverter.toDevanagari('bhagavAn')
// Returns: 'भगवान्'
```

#### `toHarvardKyoto(text)`
Converts Devanagari text to Harvard-Kyoto.

**Parameters:**
- `text` (string): Input text in Devanagari script

**Returns:**
- (string): Output text in Harvard-Kyoto format

**Example:**
```javascript
AksharamukhaConverter.toHarvardKyoto('भगवान्')
// Returns: 'bhagavAn'
```

#### `convert(text, targetScript)`
Converts text with optional auto-detection.

**Parameters:**
- `text` (string): Input text
- `targetScript` (string): Target script - 'Devanagari', 'HK', or 'auto' (default: 'auto')

**Returns:**
- (object): Object with `output`, `sourceScript`, and `targetScript` properties

**Example:**
```javascript
AksharamukhaConverter.convert('namaste', 'auto')
// Returns: {
//   output: 'नमस्ते',
//   sourceScript: 'HK',
//   targetScript: 'Devanagari'
// }
```

### Utility Functions

#### `detectScript(text)`
Detects the script of the input text.

**Parameters:**
- `text` (string): Input text

**Returns:**
- (string): 'Devanagari', 'HK', 'Mixed', or 'Unknown'

**Example:**
```javascript
AksharamukhaConverter.detectScript('गच्छति')
// Returns: 'Devanagari'
```

#### `isHKConsonant(char)`
Checks if a character is a consonant in HK scheme.

#### `isHKVowel(char)`
Checks if a character is a vowel in HK scheme.

#### `isDevanagariConsonant(char)`
Checks if a character is a Devanagari consonant.

#### `isDevanagariVowel(char)`
Checks if a character is a Devanagari vowel.

## 📝 Harvard-Kyoto Scheme Reference

### Vowels

| HK | Devanagari | Description |
|----|------------|-------------|
| a  | अ / (none) | Short a (inherent) |
| A  | आ / ा     | Long ā |
| i  | इ / ि     | Short i |
| I  | ई / ी     | Long ī |
| u  | उ / ु     | Short u |
| U  | ऊ / ू     | Long ū |
| e  | ए / े     | e |
| o  | ओ / ो     | o |
| ai | ऐ / ै     | ai (diphthong) |
| au | औ / ौ     | au (diphthong) |
| R  | ऋ / ृ     | Vocalic r |
| RR | ॠ / ॄ     | Long vocalic r |
| lR | ऌ / ॢ     | Vocalic l |
| lRR| ॡ / ॣ     | Long vocalic l |

### Consonants

| HK | Devanagari | Description |
|----|------------|-------------|
| k  | क         | Unvoiced velar |
| kh | ख         | Aspirated k |
| g  | ग         | Voiced velar |
| gh | घ         | Aspirated g |
| G  | ङ         | Velar nasal |
| c  | च         | Unvoiced palatal |
| ch | छ         | Aspirated c |
| j  | ज         | Voiced palatal |
| jh | झ         | Aspirated j |
| J  | ञ         | Palatal nasal |
| T  | ट         | Unvoiced retroflex |
| Th | ठ         | Aspirated T |
| D  | ड         | Voiced retroflex |
| Dh | ढ         | Aspirated D |
| N  | ण         | Retroflex nasal |
| t  | त         | Unvoiced dental |
| th | थ         | Aspirated t |
| d  | द         | Voiced dental |
| dh | ध         | Aspirated d |
| n  | न         | Dental nasal |
| p  | प         | Unvoiced labial |
| ph | फ         | Aspirated p |
| b  | ब         | Voiced labial |
| bh | भ         | Aspirated b |
| m  | म         | Labial nasal |
| y  | य         | Palatal semivowel |
| r  | र         | Dental semivowel |
| l  | ल         | Dental semivowel |
| v  | व         | Labial semivowel |
| s  | स         | Dental sibilant |
| S  | श         | Palatal sibilant |
| z  | ज़        | Voiced sibilant |
| h  | ह         | Aspirate |

### Special Characters

| HK | Devanagari | Description |
|----|------------|-------------|
| M  | ं         | Anusvara (nasal) |
| H  | ः         | Visarga (aspiration) |
| ~  | ँ         | Chandrabindu |
| .  | ।         | Danda (sentence end) |
| .. | ॥         | Double danda |

## 🧪 Testing

Open `aksharamukha-test.html` in your browser to:
- Try interactive conversion
- Run comprehensive unit tests
- See example conversions
- Test with Prakrit-specific words

## 📚 Examples

### Prakrit Words

```javascript
// Common Prakrit words
AksharamukhaConverter.toDevanagari('gachchhati')  // गच्छति (he goes)
AksharamukhaConverter.toDevanagari('labbhae')     // लब्भए (is obtained)
AksharamukhaConverter.toDevanagari('dhammapada')  // धम्मपद (path of dharma)
AksharamukhaConverter.toDevanagari('saMyutta')    // संयुत्त (connected)
AksharamukhaConverter.toDevanagari('bhavai')      // भवइ (becomes)
```

### Sanskrit Words

```javascript
// Sanskrit examples
AksharamukhaConverter.toDevanagari('satyam')      // सत्यम् (truth)
AksharamukhaConverter.toDevanagari('jJAnam')      // ज्ञानम् (knowledge)
AksharamukhaConverter.toDevanagari('mokSa')       // मोक्ष (liberation)
AksharamukhaConverter.toDevanagari('yogaH')       // योगः (yoga)
```

### Complete Phrases

```javascript
// Phrases
AksharamukhaConverter.toDevanagari('dharmaM caratha.')
// धर्मं चरथ। (Practice dharma)

AksharamukhaConverter.toDevanagari('sarve bhavantu sukhinaH.')
// सर्वे भवन्तु सुखिनः। (May all be happy)
```

## 🔍 How It Works

1. **Harvard-Kyoto to Devanagari:**
   - Parses input text character by character
   - Matches longest possible patterns first (e.g., 'kh' before 'k')
   - Handles consonant clusters and conjuncts
   - Adds appropriate vowel signs (matras) after consonants
   - Preserves inherent 'a' or adds virama (्) as needed

2. **Devanagari to Harvard-Kyoto:**
   - Identifies consonants, vowels, and special characters
   - Detects virama (्) to determine consonant clusters
   - Converts vowel signs (matras) to appropriate HK vowels
   - Adds inherent 'a' to consonants without virama or matra

## 🤝 Integration with Prakrit Noun App

This converter can be integrated into the Prakrit Noun Form Generator to provide client-side transliteration:

```javascript
// Example integration
function transliterateInput(word) {
  const script = AksharamukhaConverter.detectScript(word);

  if (script === 'Devanagari') {
    // Convert to HK for processing
    return AksharamukhaConverter.toHarvardKyoto(word);
  }

  return word; // Already in HK format
}

// In your form submission
const userInput = document.getElementById('word').value;
const hkFormat = transliterateInput(userInput);
// Continue with noun generation...
```

## 📄 License

MIT License - feel free to use in your projects!

## 🙏 Credits

- Inspired by [Aksharamukha](http://aksharamukha.appspot.com/) by Vinodh Rajan
- Based on [aksharamukha.js](https://github.com/paramsiddharth/aksharamukha.js) by Param Siddharth
- Optimized for Prakrit by the prakrit-noun-js project

## 🐛 Issues & Contributions

If you find any issues or want to contribute improvements, please submit an issue or pull request to the repository.

---

Made with ❤️ for lovers of ancient Indian languages
