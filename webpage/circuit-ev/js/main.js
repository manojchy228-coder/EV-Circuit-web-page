/* =========================================================
   Circuit — main.js
   Uses jQuery for DOM manipulation, event handling and animation.
   ========================================================= */
$(function () {

  /* ---------------------------------------------------------
     1. CHARGING NETWORK PAGE
     Click a station card to reveal its details.
     Uses jQuery slideToggle() for the animation and updates
     aria-expanded so screen-reader users know the state too.
     --------------------------------------------------------- */
  $(".station-toggle").on("click", function () {
    var $card = $(this).closest(".station-card");
    var $panel = $card.find(".station-panel");
    var expanded = $(this).attr("aria-expanded") === "true";

    // Close any other open card first (accordion behaviour)
    $(".station-card").not($card).each(function () {
      $(this).removeClass("is-open");
      $(this).find(".station-panel").slideUp(250);
      $(this).find(".station-toggle").attr("aria-expanded", "false");
    });

    $card.toggleClass("is-open", !expanded);
    $panel.slideToggle(280);
    $(this).attr("aria-expanded", String(!expanded));
  });

  /* Allow the whole card to open with keyboard (Enter/Space already
     works because .station-toggle is a real <button>) */


  /* ---------------------------------------------------------
     2. WEB FORM PAGE — validation + localStorage
     --------------------------------------------------------- */
  var $form = $("#signup-form");
  if ($form.length) {

    var STORAGE_KEY = "circuitMembers";

    function getMembers() {
      try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
      } catch (e) {
        return [];
      }
    }

    function saveMembers(members) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(members));
    }

    function renderMembers() {
      var members = getMembers();
      var $list = $("#members-list");
      $list.empty();

      if (members.length === 0) {
        $("#members-empty").show();
        return;
      }
      $("#members-empty").hide();

      members.forEach(function (m, index) {
        var $li = $("<li>").attr("data-index", index);
        $li.append($("<div>").addClass("member-name").text(m.name));
        $li.append(
          $("<div>").addClass("member-meta").text(
            m.vehicle + " · " + m.plan + " plan · " + m.email
          )
        );
        var $remove = $("<button>")
          .attr("type", "button")
          .addClass("remove-entry")
          .text("Remove")
          .attr("aria-label", "Remove sign-up for " + m.name);
        $li.append($remove);
        $list.append($li);
      });
    }

    // Remove an entry (event delegation, since items are added dynamically)
    $("#members-list").on("click", ".remove-entry", function () {
      var index = $(this).closest("li").data("index");
      var members = getMembers();
      members.splice(index, 1);
      saveMembers(members);
      renderMembers();
    });

    /* --- Validation rules --- */
    function showError($field, message) {
      $field.closest(".field").addClass("has-error");
      $field.closest(".field").find(".error-msg").text(message);
    }
    function clearError($field) {
      $field.closest(".field").removeClass("has-error");
      $field.closest(".field").find(".error-msg").text("");
    }

    function validateName() {
      var $f = $("#name");
      var val = $.trim($f.val());
      if (val.length < 2) {
        showError($f, "Please enter your full name (at least 2 characters).");
        return false;
      }
      clearError($f);
      return true;
    }

    function validateEmail() {
      var $f = $("#email");
      var val = $.trim($f.val());
      var pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!pattern.test(val)) {
        showError($f, "Please enter a valid email address, e.g. name@example.com.");
        return false;
      }
      clearError($f);
      return true;
    }

    function validatePhone() {
      var $f = $("#phone");
      var val = $.trim($f.val());
      var pattern = /^[0-9+\s()-]{7,15}$/;
      if (!pattern.test(val)) {
        showError($f, "Please enter a valid phone number (7-15 digits).");
        return false;
      }
      clearError($f);
      return true;
    }

    function validateVehicle() {
      var $f = $("#vehicle");
      var val = $.trim($f.val());
      if (val.length < 2) {
        showError($f, "Please tell us your vehicle make and model.");
        return false;
      }
      clearError($f);
      return true;
    }

    function validatePlan() {
      var $f = $("#plan-error-anchor");
      var checked = $("input[name='plan']:checked").length > 0;
      if (!checked) {
        $f.text("Please choose a membership plan.");
        return false;
      }
      $f.text("");
      return true;
    }

    function validateHabits() {
      var $f = $("#habits-error-anchor");
      var checked = $("input[name='habits']:checked").length > 0;
      if (!checked) {
        $f.text("Please select at least one charging habit.");
        return false;
      }
      $f.text("");
      return true;
    }

    function validateTerms() {
      var $f = $("#terms");
      var $anchor = $("#terms-error-anchor");
      if (!$f.is(":checked")) {
        $anchor.text("You must accept the terms to join.");
        return false;
      }
      $anchor.text("");
      return true;
    }

    // Live validation as the user types/leaves a field
    $("#name").on("blur input", validateName);
    $("#email").on("blur input", validateEmail);
    $("#phone").on("blur input", validatePhone);
    $("#vehicle").on("blur input", validateVehicle);
    $("input[name='plan']").on("change", validatePlan);
    $("input[name='habits']").on("change", validateHabits);
    $("#terms").on("change", validateTerms);

    $form.on("submit", function (e) {
      e.preventDefault();

      var validName = validateName();
      var validEmail = validateEmail();
      var validPhone = validatePhone();
      var validVehicle = validateVehicle();
      var validPlan = validatePlan();
      var validHabits = validateHabits();
      var validTerms = validateTerms();

      var allValid = validName && validEmail && validPhone &&
        validVehicle && validPlan && validHabits && validTerms;

      var $status = $("#form-status");

      if (!allValid) {
        $status.removeClass("success").addClass("error visible")
          .text("Please fix the highlighted fields before submitting.");
        // Move focus to the first invalid field for accessibility
        $form.find(".has-error input, .has-error select, .has-error textarea")
          .first().focus();
        return;
      }

      var member = {
        name: $.trim($("#name").val()),
        email: $.trim($("#email").val()),
        phone: $.trim($("#phone").val()),
        vehicle: $.trim($("#vehicle").val()),
        plan: $("input[name='plan']:checked").val(),
        habits: $("input[name='habits']:checked").map(function () {
          return $(this).val();
        }).get(),
        notes: $.trim($("#notes").val()),
        submittedAt: new Date().toISOString()
      };

      var members = getMembers();
      members.push(member);
      saveMembers(members);
      renderMembers();

      $status.removeClass("error").addClass("success visible")
        .text("Thanks, " + member.name + "! Your Circuit membership request has been saved.");

      $form[0].reset();
      $(".field, fieldset").removeClass("has-error");
      $(".error-msg").text("");
      $("#plan-error-anchor, #habits-error-anchor, #terms-error-anchor").text("");
    });

    renderMembers();
  }

});
