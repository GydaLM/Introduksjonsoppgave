function hideText() {
    document.getElementById('selvintroduksjonID').classList.add('selvintroduksjonClass');
}
function showText() {
    document.getElementById('selvintroduksjonID').classList.remove('selvintroduksjonClass');
}
function changeBackgroundColor() {
    document.getElementById('body').style.backgroundColor = 'rgba(58, 148, 58, 0.729)';
}
function resetBackgroundColor() {
    document.getElementById('body').style.backgroundColor = '';
}