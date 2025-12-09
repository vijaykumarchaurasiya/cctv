export const indiaHinglishLexicon = {
    // English words mapped to "Hinglish" phonetic or cultural equivalent text for TTS if needed
    // In a real system, this would modify SSML. Here we simulate text replacement.
    "price": "price (kitna hoga)",
    "service": "service (serv-iss)",
    "water": "water (paani)",
    "market": "market (bazaar)",
    "battery": "battery (batt-ree)",
    "inverter": "inverter (in-verr-ter)"
};

export const simulateIndianProcessing = (text, mixPercentage) => {
    // Simulate mixing Hindi words based on percentage
    let words = text.split(' ');

    if (mixPercentage > 20) {
        words = words.map(word => {
            const lower = word.toLowerCase().replace(/[^a-z]/g, '');
            if (lower === 'hello') return 'Namaste';
            if (lower === 'thanks') return 'Dhanyavaad';
            if (lower === 'help') return 'madad';
            return word;
        });
    }

    // Simulate "Indian Accent" via Text (since we can't control browser TTS accent perfectly without proper voice installation)
    // We will just return the modified text for display
    return words.join(' ');
};

export const speakText = (text, settings) => {
    // Basic Web Speech API Wrapper
    return new Promise((resolve, reject) => {
        if (!window.speechSynthesis) {
            console.error("Speech Synthesis not supported");
            resolve();
            return;
        }

        const utterance = new SpeechSynthesisUtterance(text);

        // Try to find a Hindi or Indian English voice
        const voices = window.speechSynthesis.getVoices();
        const indianVoice = voices.find(v => v.lang.includes('IN') || v.name.includes('India') || v.name.includes('Hindi'));

        if (indianVoice) {
            utterance.voice = indianVoice;
        }

        utterance.rate = settings.speed || 1;
        utterance.pitch = (settings.pitch / 5) || 1; // Normalize 0-10 to 0-2 (approx)

        utterance.onend = () => resolve();
        utterance.onerror = (e) => reject(e);

        window.speechSynthesis.speak(utterance);
    });
};
