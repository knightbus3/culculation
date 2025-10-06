let num1,num2,symbol,answer;
let count = 2;

    //コンピュータがランダムな数を決める
    generate_question();
    
    //答え合わせ
    let input_box=document.getElementById("input_box");
    input_box.onchange=function(){

        console.log(count);
        let guess=Number(input_box.value)
        let message;
        if((guess==answer)&&(count>=1)){
            message="正解";

        }else if((guess!=answer)&&(count>=1)){
            message="違うよ";
            input_box.value="";
            count--;
            document.getElementById("countdown").innerText="あと"+(count+1)+"回";
        }else{
            message="答えは"+answer+"だよ";
            document.getElementById("countdown").innerText="あと"+0+"回";
        }
        
        console.log(document.getElementById("result"));
        document.getElementById("result").innerText=message;
    }


    //初期化処理

    document.getElementById("reset").onclick=function(){
        generate_question();
        document.getElementById("result").innerText="";
        input_box.value="";
        count=2;
        document.getElementById("countdown").innerText="あと"+(count+1)+"回";
}


function generate_question(){
    num1 = roll_dice();
    num2 = roll_dice();
    symbol = roll_symbol();
    console.log(num1);
    console.log(symbol);
    console.log(num2);
    document.getElementById("question1").innerText = num1;
    document.getElementById("question2").innerText = num2;

    if(symbol==0){
            document.getElementById("symbol").innerText="+";
            answer=num1+num2;
            console.log(answer);
        }else if(symbol==1){
            document.getElementById("symbol").innerText="-";
            answer=num1-num2;
            console.log(answer);
        }else if(symbol==2){
            document.getElementById("symbol").innerText="multi";
        }else{
            document.getElementById("symbol").innerText="÷";
        }
}

function roll_dice(){
        return Math.floor(Math.random()*100)+1;
    }
function roll_symbol(){
    return Math.floor(Math.random()*2);//＋とーだけ
}