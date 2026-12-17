import "server-only";

// Intentionally fail closed. An environment switch cannot bypass owner review.
export const launchApproval = {
  merchant: false,
  testOrders: false,
  inventoryAndRecovery: false,
  charityRulesAndFunding: false,
  hospitalityAndVip: false,
  lodging: false,
  summitLogistics: false,
  policiesAndSupport: false,
  imageryRights: false,
  monitoredDelivery: false,
  stagingReview: false,
} as const;

/** Retired: no environment setting may reactivate the independent checkout. */
export function registrationMode(): "closed" | "test" | "live" { return "closed"; }
