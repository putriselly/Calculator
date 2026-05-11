let riwayat = [];

function press(nilai){
    document.getElementById('layar').value += nilai;
}

function count(){
    let layar = document.getElementById('layar');
    let hasil = layar.value + '=' + eval(layar.value);
    layar.value = eval(layar.value);
    riwayat.push(hasil);
    document.getElementById('riwayat').innerHTML = riwayat.join('<br>');
}

function del(){
    document.getElementById('layar').value = '';
}

function dell(){
    let layar = document.getElementById('layar')
    layar.value = layar.value.slice(0, -1);
}

function reset(){
    const res = document.getElementById("riwayat").innerHTML = '';
    if(res){
        res.remove();
    }
}