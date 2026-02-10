const appInsights = require('applicationinsights');
const config = require('../config');

let client = null;

function initialize() {
  if (config.appInsights.instrumentationKey) {
    try {
      appInsights
        .setup(config.appInsights.instrumentationKey)
        .setAutoDependencyCorrelation(true)
        .setAutoCollectRequests(true)
        .setAutoCollectPerformance(true)
        .setAutoCollectExceptions(true)
        .setAutoCollectDependencies(true)
        .setAutoCollectConsole(true, true)
        .setUseDiskRetryCaching(true)
        .start();

      client = appInsights.defaultClient;
      console.log('✅ Application Insights initialized');
    } catch (error) {
      console.warn('⚠️ Application Insights initialization failed:', error.message);
    }
  } else {
    console.log('ℹ️ Application Insights not configured (no instrumentation key)');
  }
}

function trackEvent(name, properties = {}) {
  if (client) {
    client.trackEvent({ name, properties });
  }
}

function trackMetric(name, value, properties = {}) {
  if (client) {
    client.trackMetric({ name, value, properties });
  }
}

function trackException(error, properties = {}) {
  if (client) {
    client.trackException({ exception: error, properties });
  }
}

function trackDependency(dependencyTypeName, name, data, duration, success) {
  if (client) {
    client.trackDependency({
      dependencyTypeName,
      name,
      data,
      duration,
      resultCode: success ? 200 : 500,
      success,
    });
  }
}

function trackAIUsage(role, action, tokens = 0) {
  trackEvent('AI_Usage', {
    role,
    action,
    tokens: tokens.toString(),
    timestamp: new Date().toISOString(),
  });
}

function trackUserActivity(userId, role, action) {
  trackEvent('User_Activity', {
    userId,
    role,
    action,
    timestamp: new Date().toISOString(),
  });
}

module.exports = {
  initialize,
  trackEvent,
  trackMetric,
  trackException,
  trackDependency,
  trackAIUsage,
  trackUserActivity,
  getClient: () => client,
};
