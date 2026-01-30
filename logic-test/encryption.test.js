import { describe, it, expect } from 'vitest';
import { encrypt } from './index.mjs';

describe('Encryption Logic', () => {
    it('should encrypt "Hello" to "72olle"', () => {
        expect(encrypt("Hello")).toBe("72olle");
    });

    it('should encrypt "good" to "103doo"', () => {
        expect(encrypt("good")).toBe("103doo");
    });

    it('should encrypt "hello world" to "104olle 119drlo"', () => {
        expect(encrypt("hello world")).toBe("104olle 119drlo");
    });

    it('should handle single characters', () => {
        // 'A' -> 65
        expect(encrypt("A")).toBe("65");
    });

    it('should handle two characters', () => {
        // 'No' -> 78o
        expect(encrypt("No")).toBe("78o");
    });
});
