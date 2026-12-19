
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Register | India Digital Platform</title>
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <style>
    * { box-sizing: border-box; }

    body {
      margin: 0;
      font-family: Arial, sans-serif;
      background: #f3f6fb;
      color: #172033;
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20px;
    }

    .card {
      width: 100%;
      max-width: 440px;
      background: white;
      padding: 28px;
      border-radius: 16px;
      box-shadow: 0 8px 30px #14213d18;
    }

    h1 {
      text-align: center;
      color: #12336b;
      font-size: 25px;
    }

    p { text-align: center; color: #64748b; }

    label {
      display: block;
      margin: 16px 0 7px;
      font-weight: 600;
    }

    input {
      width: 100%;
      padding: 13px;
      border: 1px solid #cbd5e1;
      border-radius: 8px;
      font-size: 16px;
    }

    button {
      width: 100%;
      padding: 14px;
      margin-top: 20px;
      border: 0;
      border-radius: 8px;
      background: #12336b;
      color: white;
      font-size: 16px;
      font-weight: bold;
      cursor: pointer;
    }

    button:disabled { opacity: .6; }

    .note {
      font-size: 12px;
      line-height: 1.5;
      margin-top: 18px;
    }

    #otpSection { display: none; }

    #status {
      font-size: 14px;
      line-height: 1.5;
      margin-top: 14px;
      overflow-wrap: anywhere;
    }

    a { color: #12336b; }
  </style>
</head>

<body>
  <main class="card">
    <h1>India Digital Platform</h1>
    <p>Create Your Account</p>

    <form id="registerForm">
      <label for="fullName">Full Name</label>
      <input id="fullName" type="text"
        placeholder="Enter your full name" required>

      <label for="mobile">Mobile Number</label>
      <input id="mobile" type="tel" inputmode="numeric"
        placeholder="10-digit mobile number"
        pattern="[6-9][0-9]{9}" required>

      <label for="email">Email Address</label>
      <input id="email" type="email"
        placeholder="Enter your email address" required>

      <label for="referral">Referral Code (Optional)</label>
      <input id="referral" type="text"
        placeholder="Enter referral code">

      <button id="sendOtp" type="submit">
        Send Email OTP
      </button>
    </form>

    <section id="otpSection">
      <label for="otp">Enter Email OTP</label>
      <input id="otp" type="text" inputmode="numeric"
        maxlength="8" placeholder="Enter 8-digit OTP">

      <button id="verifyOtp" type="button">
        Verify OTP & Register
      </button>
    </section>

    <p id="status" role="status"></p>

    <p class="note">
      Email verification is required to create your account.
      Mobile number is collected but SMS verification is not
      enabled yet.
    </p>

    <p>
      <a href="login.html">Already have an account? Login</a>
    </p>
  </main>

  <!-- Supabase library must load before config -->
  <script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.min.js"></script>
  <script src="supabase-config.js"></script>

  <script>
    const form = document.getElementById("registerForm");
    const otpSection = document.getElementById("otpSection");
    const statusBox = document.getElementById("status");
    const sendButton = document.getElementById("sendOtp");
    const verifyButton = document.getElementById("verifyOtp");

    let registrationEmail = "";

    function showStatus(message) {
      statusBox.textContent = message;
    }

    form.addEventListener("submit", async function(event) {
      event.preventDefault();

      const name = document.getElementById("fullName").value.trim();
      const mobile = document.getElementById("mobile").value.trim();
      const email = document.getElementById("email").value.trim();
      const referral = document.getElementById("referral").value.trim();

      if (!name || !/^[6-9][0-9]{9}$/.test(mobile) || !email) {
        showStatus("Please enter valid registration details.");
        return;
      }

      if (!window.supabase || typeof supabaseClient === "undefined") {
        showStatus("Supabase library or configuration could not load. Check your internet connection and config file.");
        return;
      }

      sendButton.disabled = true;
      showStatus("Sending OTP to your email...");

      try {
        const { error } = await supabaseClient.auth.signInWithOtp({
          email: email,
          options: {
            data: {
              full_name: name,
              mobile: mobile,
              referral_code_entered: referral
            }
          }
        });

        if (error) throw error;

        registrationEmail = email;
        otpSection.style.display = "block";
        showStatus("OTP sent successfully. Please check your inbox and spam folder.");
      } catch (error) {
        showStatus("OTP error: " + (error.message || "Please try again."));
      } finally {
        sendButton.disabled = false;
      }
    });

    verifyButton.addEventListener("click", async function() {
      const token = document.getElementById("otp").value.trim();

      if (!/^[0-9]{8}$/.test(token)) {
        showStatus("Please enter the 8-digit OTP.");
        return;
      }

      verifyButton.disabled = true;
      showStatus("Verifying OTP...");

      try {
        const { error } = await supabaseClient.auth.verifyOtp({
          email: registrationEmail,
          token: token,
          type: "email"
        });

        if (error) throw error;

        showStatus("Email verified. Account created successfully!");
        form.style.display = "none";
        otpSection.style.display = "none";
      } catch (error) {
        showStatus("Verification error: " + (error.message || "Please try again."));
      } finally {
        verifyButton.disabled = false;
      }
    });
  </script>
</body>
</html>
