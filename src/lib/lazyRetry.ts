import React from 'react';

/**
 * A utility to retry lazy loading components that fail due to network errors
 * (often happens when a new version is deployed and old chunks are deleted).
 */
export const lazyRetry = (componentImport: () => Promise<any>) => {
  return new Promise<any>((resolve, reject) => {
    // Try to import the component
    componentImport()
      .then((component) => {
        resolve(component);
      })
      .catch((error) => {
        // If it fails, check if we've already retried
        const hasRetried = window.sessionStorage.getItem('retry-lazy-refreshed');
        
        if (!hasRetried) {
          // If not, set a flag and reload the page to get the new index.html
          window.sessionStorage.setItem('retry-lazy-refreshed', 'true');
          window.location.reload();
        } else {
          // If we already retried, throw the error to be caught by ErrorBoundary
          reject(error);
        }
      });
  });
};
