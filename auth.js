// ====== FIREBASE CONFIGURATION ======
const firebaseConfig = {
    apiKey: "AIzaSyDpXTwmLvrWy_ypN3l5vwAUHBkHeiLVjJo",
    authDomain: "moodmusic-d128c.firebaseapp.com",
    databaseURL: "https://moodmusic-d128c-default-rtdb.firebaseio.com",
    projectId: "moodmusic-d128c",
    storageBucket: "moodmusic-d128c.firebasestorage.app",
    messagingSenderId: "393641821759",
    appId: "1:393641821759:web:88ebf78c70e49000239a8a",
    measurementId: "G-QYCE320G6Z"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const database = firebase.database();

// ====== EMAILJS CONFIGURATION (OPTIONAL) ======
// Sign up at https://www.emailjs.com/ and replace these to send real emails
const EMAILJS_PUBLIC_KEY = "YOUR_EMAILJS_PUBLIC_KEY";
const EMAILJS_SERVICE_ID = "YOUR_SERVICE_ID";
const EMAILJS_TEMPLATE_ID = "YOUR_TEMPLATE_ID";

// Initialize EmailJS if configured
if (typeof emailjs !== 'undefined' && EMAILJS_PUBLIC_KEY !== "YOUR_EMAILJS_PUBLIC_KEY") {
    emailjs.init(EMAILJS_PUBLIC_KEY);
}

// ====== DOM ELEMENTS ======
const authForm = document.getElementById('authForm');
const googleLoginBtn = document.getElementById('googleLoginBtn');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const confirmPasswordInput = document.getElementById('confirmPassword');
const confirmPasswordGroup = document.getElementById('confirmPasswordGroup');
const submitBtn = document.getElementById('submitBtn');
const toggleAuth = document.getElementById('toggleAuth');
const authSubtitle = document.getElementById('authSubtitle');
const toggleText = document.getElementById('toggleText');
const otpVerification = document.getElementById('otpVerification');
const otpInput = document.getElementById('otpInput');
const verifyOtpBtn = document.getElementById('verifyOtpBtn');
const resendOtpBtn = document.getElementById('resendOtpBtn');

let isLogin = true;
let generatedOTP = null;
let pendingEmail = null;
let pendingPassword = null;

// ====== HELPER FUNCTIONS ======

// Generate 6-digit OTP
function generateOTP() {
    return Math.floor(100000 + Math.random() * 900000).toString();
}

// Send OTP via Email
function sendOTPEmail(email, otp) {
    // For testing - show OTP in alert and console
    console.log('OTP for ' + email + ': ' + otp);
    alert('FOR TESTING: Your OTP is: ' + otp + '\n\n(In production, this will be sent to your email)');

    // If EmailJS is configured, send actual email
    if (typeof emailjs !== 'undefined' && EMAILJS_PUBLIC_KEY !== "YOUR_EMAILJS_PUBLIC_KEY") {
        const templateParams = {
            to_email: email,
            otp_code: otp,
            to_name: email.split('@')[0]
        };

        emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams)
            .then((response) => {
                console.log('Email sent successfully!', response.status);
            })
            .catch((error) => {
                console.error('Email sending failed:', error);
            });
    }
}

// ====== TOGGLE AUTH MODE ======
toggleAuth.addEventListener('click', (e) => {
    e.preventDefault();
    isLogin = !isLogin;

    if (isLogin) {
        authSubtitle.textContent = "Join the vibes. Start your journey.";
        submitBtn.textContent = "Sign In";
        toggleText.innerHTML = `Don't have an account? <a href="#" id="toggleAuth">Sign Up</a>`;
        confirmPasswordGroup.style.display = 'none';
        confirmPasswordInput.removeAttribute('required');
    } else {
        authSubtitle.textContent = "Create an account to save your favorites.";
        submitBtn.textContent = "Sign Up";
        toggleText.innerHTML = `Already have an account? <a href="#" id="toggleAuth">Sign In</a>`;
        confirmPasswordGroup.style.display = 'block';
        confirmPasswordInput.setAttribute('required', 'required');
    }

    // Re-attach listener because we replaced innerHTML
    document.getElementById('toggleAuth').addEventListener('click', (ev) => {
        ev.preventDefault();
        toggleAuth.click();
    });
});

// ====== AUTH ACTIONS ======

// Email/Password Auth
authForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = emailInput.value;
    const password = passwordInput.value;
    const confirmPassword = confirmPasswordInput.value;

    if (isLogin) {
        // Sign In
        auth.signInWithEmailAndPassword(email, password)
            .then((userCredential) => {
                const user = userCredential.user;
                // Update last login in database
                return database.ref('users/' + user.uid + '/lastLogin').set(new Date().toISOString());
            })
            .then(() => {
                window.location.href = 'moodmusic.html';
            })
            .catch(err => alert('Login failed: ' + err.message));
    } else {
        // Sign Up - Validate password match
        if (password !== confirmPassword) {
            alert('Passwords do not match!');
            return;
        }

        if (password.length < 6) {
            alert('Password should be at least 6 characters long.');
            return;
        }

        // Generate and send OTP
        generatedOTP = generateOTP();
        pendingEmail = email;
        pendingPassword = password;

        // Store OTP temporarily in database (expires in 10 minutes)
        const otpRef = database.ref('pendingUsers/' + email.replace(/[.@]/g, '_'));
        otpRef.set({
            email: email,
            otp: generatedOTP,
            timestamp: Date.now(),
            expiresAt: Date.now() + (10 * 60 * 1000) // 10 minutes
        })
        .then(() => {
            // Send OTP via email
            sendOTPEmail(email, generatedOTP);

            // Hide the form and show OTP verification section
            authForm.style.display = 'none';
            googleLoginBtn.style.display = 'none';
            document.querySelector('.divider').style.display = 'none';
            otpVerification.style.display = 'block';
        })
        .catch(err => {
            alert('Error: ' + err.message);
        });
    }
});

// Google Login
googleLoginBtn.addEventListener('click', () => {
    const provider = new firebase.auth.GoogleAuthProvider();
    auth.signInWithPopup(provider)
        .then((result) => {
            const user = result.user;
            // Store/update user data in database
            return database.ref('users/' + user.uid).set({
                email: user.email,
                displayName: user.displayName || '',
                photoURL: user.photoURL || '',
                provider: 'google',
                createdAt: new Date().toISOString(),
                lastLogin: new Date().toISOString(),
                verified: true
            });
        })
        .then(() => {
            window.location.href = 'moodmusic.html';
        })
        .catch(err => {
            console.error(err);
            alert("Google Login Failed: " + err.message);
        });
});

// ====== OTP VERIFICATION HANDLERS ======

// Verify OTP
verifyOtpBtn.addEventListener('click', () => {
    const enteredOTP = otpInput.value.trim();

    if (!enteredOTP || enteredOTP.length !== 6) {
        alert('Please enter a valid 6-digit OTP.');
        return;
    }

    // Retrieve stored OTP from database
    const otpRef = database.ref('pendingUsers/' + pendingEmail.replace(/[.@]/g, '_'));
    
    otpRef.once('value')
        .then((snapshot) => {
            const data = snapshot.val();
            
            if (!data) {
                alert('OTP expired or invalid. Please request a new one.');
                return;
            }

            // Check if OTP has expired (10 minutes)
            if (Date.now() > data.expiresAt) {
                alert('OTP has expired. Please request a new one.');
                otpRef.remove();
                return;
            }

            // Verify OTP
            if (enteredOTP === data.otp) {
                // OTP is correct, create Firebase Auth account
                return auth.createUserWithEmailAndPassword(pendingEmail, pendingPassword);
            } else {
                throw new Error('Invalid OTP. Please try again.');
            }
        })
        .then((userCredential) => {
            if (userCredential) {
                const user = userCredential.user;
                
                // Save user data to database
                return database.ref('users/' + user.uid).set({
                    email: user.email,
                    createdAt: new Date().toISOString(),
                    lastLogin: new Date().toISOString(),
                    verified: true
                }).then(() => {
                    // Clean up pending OTP
                    return otpRef.remove();
                }).then(() => {
                    alert('Account created successfully! Redirecting to dashboard...');
                    window.location.href = 'moodmusic.html';
                });
            }
        })
        .catch(err => {
            alert(err.message);
        });
});

// Resend OTP
resendOtpBtn.addEventListener('click', () => {
    if (pendingEmail) {
        // Generate new OTP
        generatedOTP = generateOTP();

        // Update OTP in database
        const otpRef = database.ref('pendingUsers/' + pendingEmail.replace(/[.@]/g, '_'));
        otpRef.update({
            otp: generatedOTP,
            timestamp: Date.now(),
            expiresAt: Date.now() + (10 * 60 * 1000) // 10 minutes
        })
        .then(() => {
            sendOTPEmail(pendingEmail, generatedOTP);
            alert('New OTP sent!');
        })
        .catch(err => {
            alert('Error resending OTP: ' + err.message);
        });
    }
});

// Check if user is already logged in
auth.onAuthStateChanged(user => {
    if (user) {
        // Check if user data exists in database
        database.ref('users/' + user.uid).once('value')
            .then((snapshot) => {
                if (snapshot.exists()) {
                    window.location.href = 'moodmusic.html';
                }
            });
    }
});
