/** @format */

// Check if localStorage is available and accessible
function isLocalStorageAvailable() {
	try {
		const test = '__storage_test__';
		localStorage.setItem(test, test);
		localStorage.removeItem(test);
		return true;
	} catch (e) {
		return false;
	}
}

// Cache for hiscore when localStorage is unavailable
let hiscoreCache = 0;

function savefileGetNumber(key, defaultValue = 0.0) {
	try {
		let retVal = localStorage.getItem(key);

		if (retVal == null) {
			return defaultValue;
		} else {
			return Number(retVal);
		}
	} catch (e) {
		// Return default value if localStorage is not available
		return defaultValue;
	}
}

// Returns if number was bigger
function savefileUpdateNumber(key, value, defaultValue = 0.0) {
	try {
		let diff = value - savefileGetNumber(key, defaultValue);

		if (diff > 0) {
			localStorage.setItem(key, value);
			return true;
		} else {
			return false;
		}
	} catch (e) {
		// Silently fail if localStorage is not available
		return false;
	}
}

function savefileHiscoreGet() {
	// Try to get from localStorage first
	if (isLocalStorageAvailable()) {
		return savefileGetNumber("bcsqr", 0);
	}
	// Fallback to cache
	return hiscoreCache;
}

function savefileHiscoreUpdate(score) {
	// Try to update in localStorage first
	if (isLocalStorageAvailable()) {
		const updated = savefileUpdateNumber("bcsqr", score);
		if (updated) hiscoreCache = score;
		return updated;
	}
	// Fallback to cache
	if (score > hiscoreCache) {
		hiscoreCache = score;
		return true;
	}
	return false;
}

// function savefileSet(key, val) {
// 	localStorage.setItem(key, JSON.stringify(val));
// }

// function savefileGet(key) {
// 	return JSON.parse(localStorage.getItem(key));
// }

// function savefileExist(key) {
// 	return localStorage.getItem(key) != null;
// }
