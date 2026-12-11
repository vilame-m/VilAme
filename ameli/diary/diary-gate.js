document.getElementById('diary-login').addEventListener('submit', (event) => {
  event.preventDefault();
  const input = document.getElementById('diary-password');
  const error = document.getElementById('password-error');
  if (input.value === '0925') {
    sessionStorage.setItem('ameli-diary-unlocked', 'yes');
    location.href = 'diary.html';
  } else {
    const reactions = {
      '0409': '私はヴィル先輩じゃないですよう！',
      '1202': 'ルーク先輩は秘密の日記なんて……つける？',
      '0506': '語尾に「だべ」ってつけたら、エペルの日記ってことになるかな？',
      '0703': 'すごーい！わざわざ調べたんですか！'
    };
    error.textContent = reactions[input.value] || 'あれれ？ 違うみたいです！';
    error.hidden = false;
    input.setAttribute('aria-invalid', 'true');
    input.select();
  }
});
document.getElementById('diary-password').addEventListener('input', () => {
  const input = document.getElementById('diary-password');
  document.getElementById('password-error').hidden = true;
  input.removeAttribute('aria-invalid');
});
