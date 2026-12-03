document.getElementById('signupForm').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('تم تسجيلك كلاعب محترف! جارٍ الانتقال للملعب...');
    window.location.href = "index1.html"; // بعد التسجيل يروح لصفحة الدخول
});