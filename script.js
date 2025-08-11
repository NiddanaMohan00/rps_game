let user_score=0
    let ai_score=0
    function clickMe(choice){
        
        document.getElementById('user-choice').innerHTML="You have  choosen "+choice
        let ai;
        let num=Math.floor(Math.random()*100)
        if(num>0 && num<=33){
            ai="paper"
        }
        else if(num>34 && num<=66){
            ai="rock"
        }
        else{
            ai="scissor"
        }
        document.getElementById('ai-choice').innerHTML="Computer has  choosen "+ai
        
        if(choice==ai){
            document.getElementById('result').innerHTML="It's Draw"
            document.getElementById('result').style.color="coral"
            document.getElementById('user-score').innerHTML="Your Score : "+user_score
            document.getElementById('ai-score').innerHTML="Computer Score : "+ai_score
        }
        else if((choice=='paper'&&ai=='rock')||(choice=='scissor'&&ai=='paper')||(choice=='rock'&&ai=='scissor')){
            user_score++
            document.getElementById('result').innerHTML="You WON"
            document.getElementById('result').style.color="green"
            document.getElementById('user-score').innerHTML="Your Score : "+user_score
            document.getElementById('ai-score').innerHTML="Computer Score : "+ai_score
        }
        else if((choice=='scissor'&&ai=='rock')||(choice=='rock'&&ai=='paper')||(choice=='paper'&&ai=='scissor')){
            ai_score++
            document.getElementById('result').innerHTML="Computer WON"
            document.getElementById('result').style.color="red"
            document.getElementById('user-score').innerHTML="Your Score : "+user_score
            document.getElementById('ai-score').innerHTML="Computer Score : "+ai_score
        }
        
    }
    
    