fetch('/header.html')
  .then((response) => {
    if (!response.ok) throw new Error('ヘッダーの読み込みに失敗しました');
    return response.text();
  })
  .then((html) => {
    document.getElementById('header').innerHTML = html;
  })
  .catch((error) => console.error(error));
