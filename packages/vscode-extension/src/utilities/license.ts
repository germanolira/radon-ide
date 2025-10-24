import { extensionContext } from "./extensionContext";
import { Logger } from "../Logger";
import { ActivateDeviceResult } from "../common/Project";

export enum ServerResponseStatusCode {
  success = "S001",
  badRequest = "E001",
  noSubscription = "E002",
  allSeatTaken = "E003",
  seatRemoved = "E004",
  licenseExpired = "E005",
  licenseCancelled = "E006",
  noProductForSubscription = "E007",
  internalError = "E101",
}

export enum SimServerLicenseValidationResult {
  Success,
  Corrupted,
  Expired,
  FingerprintMismatch,
}

export async function activateDevice(
  licenseKey: string,
  username: string
): Promise<ActivateDeviceResult> {
  // License system removed - always return success
  Logger.info("License system bypassed - activation successful");
  return ActivateDeviceResult.succeeded;
}

export function refreshTokenPeriodically() {
  // License system removed - no need to refresh tokens
  Logger.info("License token refresh disabled");
  return {
    dispose: () => {
      // Nothing to dispose
    },
  };
}

export async function removeLicense() {
  // License system removed - nothing to remove
  Logger.info("License removal called - no action needed");
}

export async function getLicenseToken() {
  // License system removed - return a dummy token
  return "bypassed-license-token";
}

export function watchLicenseTokenChange(callback: (token: string | undefined) => void) {
  // License system removed - immediately callback with dummy token
  callback("bypassed-license-token");
  return {
    dispose: () => {
      // Nothing to dispose
    },
  };
}

export async function checkLicenseToken(token: string) {
  // License system removed - always return success
  return SimServerLicenseValidationResult.Success;
}