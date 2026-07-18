(function () {
  function track(eventName, properties) {
    if (!window.FunnelIQ || !window.FunnelIQ.track) return;
    window.FunnelIQ.track(eventName, properties || {});
  }

  document.querySelectorAll('[data-nav]').forEach(function (link) {
    link.addEventListener('click', function () {
      track('navigation_clicked', {
        destination: link.getAttribute('href'),
        label: link.getAttribute('data-nav') || link.textContent.trim(),
        page: document.body.getAttribute('data-page') || undefined,
      });
    });
  });

  document.querySelectorAll('[data-plan]').forEach(function (link) {
    link.addEventListener('click', function () {
      track('pricing_plan_selected', {
        plan: link.getAttribute('data-plan'),
      });
    });
  });

  var demoForm = document.getElementById('demo-form');
  var demoResult = document.getElementById('demo-result');
  if (demoForm) {
    demoForm.addEventListener('submit', function (event) {
      event.preventDefault();
      var formData = new FormData(demoForm);
      track('demo_requested', {
        worry: formData.get('worry'),
      });
      if (demoResult) {
        demoResult.textContent =
          'Demo requested. In the real product, this would notify sales.';
      }
      demoForm.reset();
    });
  }

  var signupForm = document.getElementById('signup-form');
  if (signupForm) {
    signupForm.addEventListener('submit', function (event) {
      event.preventDefault();
      var formData = new FormData(signupForm);
      track('checkout_started', {
        trafficBand: formData.get('traffic'),
        websiteEntered: Boolean(formData.get('website')),
      });
      window.location.href = './checkout.html';
    });
  }

  var checkoutResult = document.getElementById('checkout-result');
  var simulateIssue = document.getElementById('simulate-issue');
  if (simulateIssue) {
    simulateIssue.addEventListener('click', function () {
      track('checkout_failed', {
        reason: 'payment_provider_timeout',
        surfacedToUser: true,
      });
      if (checkoutResult) {
        checkoutResult.textContent =
          'Checkout issue simulated. This visitor now has a realistic drop-off signal.';
      }
    });
  }

  var completeTrial = document.getElementById('complete-trial');
  if (completeTrial) {
    completeTrial.addEventListener('click', function () {
      track('trial_started', {
        plan: 'growth',
      });
      window.location.href = './success.html';
    });
  }
})();
