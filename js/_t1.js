var CHUNK_TEST_A = (function(){
  // teste de tamanho: este arquivo tem cerca de 9 KB
  var s = 'abcdefghij';
  var out = [];
  for (var i = 0; i < 200; i++) { out.push(s + i); }
  return out.length;
})();
