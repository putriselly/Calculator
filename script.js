function press(nilai){
    document.getElementById('layar').value += nilai;
}

function count(){
    let layar = document.getElementById('layar');
    layar.value = eval(layar.value);
}

function del(){
    document.getElementById('layar').value = '';
}

function dell(){
    let layar = document.getElementById('layar')
    layar.value = layar.value.slice(0, -1);
}