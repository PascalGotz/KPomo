// state
var timer = null;
var remaining = 0; // seconds
var inBreak = false;
var sessionTotal = 0; // seconds for current session

// Called after the HTML page has loaded and renders the timer's initial
// state in the user interface.
function onPageLoad() {
  updateDisplay();
  loadAppVersion();
}

// Loads the application version from config.xml and displays it in the
// footer. A local file request can return status 0 on Kindle, while a local
// development server returns a regular successful HTTP status.
function loadAppVersion() {
  var request = new XMLHttpRequest();

  request.onreadystatechange = function() {
    if (request.readyState !== 4) return;
    if (request.status !== 0 && (request.status < 200 || request.status >= 300)) return;

    var config = request.responseXML;
    if (!config || !config.documentElement) return;

    var version = config.documentElement.getAttribute('version');
    if (!version) return;

    document.getElementById('app-version').textContent = version;
  };

  request.open('GET', 'config.xml', true);
  request.send(null);
}

// Updates the time display, session label, and progress bar based on the
// current values of remaining, inBreak, and sessionTotal.
function updateDisplay() {
  var mins = Math.floor(remaining / 60);
  var secs = remaining % 60;
  document.getElementById('time-display').textContent =
    (mins < 10 ? '0' + mins : mins) + ':' +
    (secs < 10 ? '0' + secs : secs);
  // Mark the current or next session type in the session selector.
  document.getElementById('work-session-option').className =
    inBreak ? 'session-option' : 'session-option selected';
  document.getElementById('break-session-option').className =
    inBreak ? 'session-option selected' : 'session-option';
  // update progress bar
  var fill = document.getElementById('progress-fill');
  if (sessionTotal > 0) {
    var perc = ((sessionTotal - remaining) / sessionTotal) * 100;
    fill.style.width = perc + '%';
  } else {
    fill.style.width = '0%';
  }
}

// Disables the duration inputs and hides the settings while a session is
// running or paused.
function disableSettings() {
  document.getElementById('work-duration').disabled = true;
  document.getElementById('break-duration').disabled = true;
  document.body.classList.add('running');
}

// Enables the duration inputs and makes the settings visible again when a
// session is reset or completed.
function enableSettings() {
  document.getElementById('work-duration').disabled = false;
  document.getElementById('break-duration').disabled = false;
  document.body.classList.remove('running');
}

// Selects which session type should start next. The selection can only be
// changed while the duration settings are enabled.
function selectSession(useBreak) {
  if (document.getElementById('work-duration').disabled) return;

  inBreak = useBreak;
  remaining = 0;
  sessionTotal = 0;
  updateDisplay();
}

// Starts a new session or resumes a paused session. For a new session, the
// configured work or break duration is converted to seconds. The controls
// are then updated and tick is called once per second.
function startTimer() {
  var workInput = document.getElementById('work-duration');
  var breakInput = document.getElementById('break-duration');
  if (remaining === 0) {
    // initialize
    var minutes = inBreak ? parseInt(breakInput.value, 10) : parseInt(workInput.value, 10);
    remaining = minutes * 60;
    sessionTotal = remaining;
  }

  disableSettings();
  document.getElementById('start-button').disabled = true;
  document.getElementById('pause-button').disabled = false;
  document.getElementById('reset-button').disabled = false;

  timer = setInterval(tick, 1000);
}

// Pauses the running countdown without discarding the remaining time or the
// current session type. Starting the timer again resumes the session.
function pauseTimer() {
  clearInterval(timer);
  timer = null;
  document.getElementById('start-button').disabled = false;
  document.getElementById('pause-button').disabled = true;
  // keep settings hidden but inputs remain disabled
}

// Stops the countdown and resets the current session time to zero. The
// session type (work or break) remains unchanged, and the duration settings
// are enabled again.
function resetTimer() {
  clearInterval(timer);
  timer = null;
  remaining = 0;
  sessionTotal = 0;
  document.getElementById('start-button').disabled = false;
  document.getElementById('pause-button').disabled = true;
  document.getElementById('reset-button').disabled = true;
  updateDisplay();
  enableSettings();
}

// Changes the work or break duration through the plus/minus controls.
// which selects the input ("work" or "break"), while delta specifies the
// amount to add. The duration is limited to a minimum of one minute.
function changeDuration(which, delta) {
  var el = document.getElementById(which + '-duration');
  if (!el) return;
  var newVal = parseInt(el.value, 10) + delta;
  if (newVal < 1) newVal = 1;
  el.value = newVal;
}

// Called by the interval once per second. It decreases the countdown while
// time remains. When the session ends, it stops the interval, flashes the
// page, and switches between work and break for the next start.
function tick() {
  if (remaining > 0) {
    remaining--;
    updateDisplay();
  } else {
    clearInterval(timer);
    timer = null;
    flashCompletion();
    inBreak = !inBreak;
    remaining = 0;
    document.getElementById('start-button').disabled = false;
    document.getElementById('pause-button').disabled = true;
    document.getElementById('reset-button').disabled = true;
    enableSettings();
    updateDisplay();
  }
}

// Inverts the page three times for one second, with one normal second between
// flashes. The page always returns to its normal appearance at the end.
function flashCompletion() {
  var flashesRemaining = 3;

  function flash() {
    document.body.classList.add('inverted');

    setTimeout(function() {
      document.body.classList.remove('inverted');
      flashesRemaining--;

      if (flashesRemaining > 0) {
        setTimeout(flash, 1000);
      }
    }, 1000);
  }

  flash();
}

// Temporarily displays a message in the #message element. message contains
// the text to show, while timeout specifies the duration in milliseconds and
// defaults to 2000 milliseconds when omitted.
function showMessage(message, timeout) {
  var el = document.getElementById('message');
  if (!el) return;
  el.textContent = message;
  el.style.display = 'block';
  // Hides the message again after the specified duration.
  setTimeout(function() {
    el.style.display = 'none';
  }, timeout || 2000);
}
