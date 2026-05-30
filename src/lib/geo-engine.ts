// ====== DriveLegal AI — Geo-Fencing Engine ======
import type { GeoLocation } from "@/types";
import { states } from "@/data/states-districts";

/**
 * Get user's current location via browser Geolocation API
 */
export function getCurrentLocation(): Promise<GeoLocation> {
  return new Promise((resolve, reject) => {
    if (!("geolocation" in navigator)) {
      reject(new Error("Geolocation is not supported by this browser."));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude, accuracy } = position.coords;
        const detected = detectStateFromCoords(latitude, longitude);

        resolve({
          latitude,
          longitude,
          state: detected.state,
          district: detected.district,
          accuracy,
        });
      },
      (error) => {
        switch (error.code) {
          case error.PERMISSION_DENIED:
            reject(new Error("Location permission denied. Please enable location access."));
            break;
          case error.POSITION_UNAVAILABLE:
            reject(new Error("Location information is unavailable."));
            break;
          case error.TIMEOUT:
            reject(new Error("Location request timed out."));
            break;
          default:
            reject(new Error("An unknown error occurred."));
        }
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 300000, // Cache for 5 minutes
      }
    );
  });
}

/**
 * Detect state from coordinates using nearest-state algorithm
 * Uses Haversine distance to find closest state center
 */
export function detectStateFromCoords(
  lat: number,
  lng: number
): { state: string | null; district: string | null } {
  let nearestState: string | null = null;
  let nearestDistrict: string | null = null;
  let minDistance = Infinity;

  for (const state of states) {
    const distToState = haversineDistance(lat, lng, state.centerCoordinates.lat, state.centerCoordinates.lng);

    if (distToState < minDistance) {
      minDistance = distToState;
      nearestState = state.code;
      nearestDistrict = null;
    }

    // Check districts for more precise location (by RTO code proximity)
    for (const district of state.districts) {
      const distToDistrict = haversineDistance(lat, lng, state.centerCoordinates.lat, state.centerCoordinates.lng);

      if (distToDistrict < minDistance) {
        minDistance = distToDistrict;
        nearestState = state.code;
        nearestDistrict = district.name;
      }
    }
  }

  return { state: nearestState, district: nearestDistrict };
}

/**
 * Calculate distance between two coordinates using Haversine formula
 * Returns distance in kilometers
 */
export function haversineDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371; // Earth's radius in kilometers
  const dLat = toRadians(lat2 - lat1);
  const dLon = toRadians(lon2 - lon1);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRadians(lat1)) *
      Math.cos(toRadians(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

function toRadians(degrees: number): number {
  return degrees * (Math.PI / 180);
}

/**
 * Get state info by code
 */
export function getStateByCode(code: string) {
  return states.find((s) => s.code === code);
}

/**
 * Get all state codes
 */
export function getStateCodes(): string[] {
  return states.map((s) => s.code);
}

/**
 * Get state name by code
 */
export function getStateName(code: string): string {
  const state = states.find((s) => s.code === code);
  return state?.name ?? code;
}
