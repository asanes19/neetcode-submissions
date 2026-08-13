class Solution {
    isAnagram(s: string, t: string): boolean {
        if (s.length !== t.length) {
            return false;
        }
        const freq = new Map<string, number>();

        for (let i = 0; i < s.length; i++) {
            const currentCount = freq.get(s[i]) ?? 0;
            const newCount = currentCount + 1;
            freq.set(s[i], newCount);
        }
        for (let i = 0; i < t.length; i++) {
            const currentCount = freq.get(t[i]) ?? 0;
            const newCount = currentCount - 1;
            freq.set(t[i], newCount);
        }

        for (const count of freq.values()) {
            if (count !== 0) {
                return false;
            }
        }

        return true;
    }
}
