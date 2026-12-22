// The Christmas look switches itself off at this moment (Lagos time); no redeploy needed.
// Every seasonal style hangs off <html data-season="christmas">, set before first paint in layout.tsx.
export const CHRISTMAS_ENDS = '2027-01-10T00:00:00+01:00';

export const christmasScript = `if(Date.now()<Date.parse('${CHRISTMAS_ENDS}'))document.documentElement.dataset.season='christmas'`;
