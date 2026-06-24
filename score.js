
let score=0;
let wickets=0;
let overs=0;
let balls=0;
let bowler_data=[];
let batsman_data=[];
let target = 0;
let number_of_overs=0;
let ballLogs = [];
let extras=0;

class batsman {
    constructor(name) {
        this.name = name;
        this.runs = 0;
        this.balls = 0;
        this._4s = 0;
        this._6s = 0;
        this.strike_rate = 0;
        this.data={};
        this.is_out=false;
    }
}

class bowler {
    constructor(name) {
        this.name = name;
        this.balls=0;
        this.over = [];
        this.overs = 0;
        this.maidens = 0;
        this.runs_conceded = 0;
        this.wickets = 0;
        this.economy_rate = 0;
    }
}

function update_score(){
    const matchDetails = JSON.parse(localStorage.getItem("match_details"));   
    if (matchDetails) {
        if (innings === 1) {
            document.getElementById("display").innerText = `${matchDetails.bat_first} ${score}/${wickets}(${overs}.${balls%6}) vs. ${matchDetails.bat_second}`;
        } else {
            const firstInningsData = JSON.parse(localStorage.getItem("firstInningsData")) || {};
            const firstInningsWickets = firstInningsData.wickets || 0;
            const firstInningsOvers = firstInningsData.overs || 0;
            const firstInningsBalls = firstInningsData.balls || 0;
            document.getElementById("display").innerText = `${matchDetails.bat_second} ${score}/${wickets}(${overs}.${balls%6}) vs. ${matchDetails.bat_first} ${target - 1}/${firstInningsWickets}(${firstInningsOvers}.${firstInningsBalls%6})`;
        }
    }
    const latestCommentary = ballLogs[ballLogs.length - 1]?.commentary || "No commentary available";
    document.getElementById("ball_commentary").innerText = latestCommentary;
    
    document.getElementById('striker').innerText=striker.name;
    document.getElementById('non-striker').innerText=non_striker.name;

    document.getElementById('striker_runs').innerText=striker.runs;
    document.getElementById('striker_balls').innerText=striker.balls;
    document.getElementById('striker_4s').innerText=striker._4s;
    document.getElementById('striker_6s').innerText=striker._6s;
    document.getElementById('striker_strike_rate').innerText=(typeof striker.strike_rate === 'number' && !isNaN(striker.strike_rate)) ? striker.strike_rate.toFixed(2) : "0.00";

    document.getElementById('non-striker_runs').innerText=non_striker.runs;
    document.getElementById('non-striker_balls').innerText=non_striker.balls;
    document.getElementById('non-striker_4s').innerText=non_striker._4s;
    document.getElementById('non-striker_6s').innerText=non_striker._6s;
    document.getElementById('non-striker_strike_rate').innerText=(typeof non_striker.strike_rate === 'number' && !isNaN(non_striker.strike_rate)) ? non_striker.strike_rate.toFixed(2) : "0.00";

    document.getElementById("bowler").innerText = Bowler.name;
    document.getElementById("bowler_overs").innerText = Bowler.overs;
    document.getElementById("maidens").innerText = Bowler.maidens;
    document.getElementById("runs_conceded").innerText = Bowler.runs_conceded;
    document.getElementById("wickets").innerText = Bowler.wickets;
    document.getElementById("economy_rate").innerText = (typeof Bowler.economy_rate === 'number' && !isNaN(Bowler.economy_rate)) ? Bowler.economy_rate.toFixed(2) : "0.00";

    document.getElementById("over").innerText=Bowler.over.join("\t");
    
}

function start_match() {
    try {
        const Team1 = document.getElementById("team1").value.trim();
        const Team2 = document.getElementById("team2").value.trim();
        const Toss_winner = document.getElementById("toss_winner").value.trim();
        const Toss_decision = document.getElementById("toss_decision").value.trim();
        const number_of_overs=document.getElementById("total_overs").value.trim();
        let bat_first;
        let bat_second;
        if (!Team1 || !Team2 || !Toss_winner || !Toss_decision || !number_of_overs) {
            alert("Please make sure all fields are filled out.");
            return;
        }
        else if (Team1===Team2) {
            alert("Please make sure the names of both the teams are different");
            return;
        }
        else if(number_of_overs==="0"){
            alert("Number of overs can't be 0");
            return;
        }
        if ((Toss_winner.toLowerCase() === "team1" && Toss_decision.toLowerCase() === "bat") || 
            (Toss_winner.toLowerCase() === "team2" && Toss_decision.toLowerCase() === "bowl")) {
            bat_first = Team1;
            bat_second = Team2;
        } else {
            bat_first = Team2;
            bat_second = Team1;
        }
        innings=1;
        localStorage.setItem("innings",innings)

        if(balls===0 && score===0){
        while (true ) {
            striker_name = getValidPlayerName("Enter name of the strike batter:");
            non_striker_name = getValidPlayerName("Enter name of the non-strike batter:");
            Bowler_name = getValidPlayerName("Enter name of the first bowler:");
            if (striker_name === non_striker_name) {
                alert("Striker and non-striker cannot have the same name!");
                continue;
            }
            if (striker_name === Bowler_name || non_striker_name === Bowler_name) {
                alert("Batter names cannot be the same as the bowler's name!");
                continue;
            }
            break;
        }
            striker=new batsman(striker_name);
            non_striker=new batsman(non_striker_name);
            Bowler=new bowler(Bowler_name);

            const match_details = { Team1, Team2, Toss_winner, Toss_decision,bat_first, bat_second };
            localStorage.setItem("match_details", JSON.stringify(match_details));
            localStorage.setItem("striker", JSON.stringify(striker));
            localStorage.setItem("non_striker", JSON.stringify(non_striker));
            localStorage.setItem("Bowler", JSON.stringify(Bowler));
            localStorage.setItem("number_of_overs", number_of_overs);
            window.open("live.html", "_self");  
        }    
    } catch (error) {
        console.error("Error starting match:", error);
    }
}

function showResult() {
    const matchDetails = JSON.parse(localStorage.getItem("match_details")); 
    let result="";  
    const balls_left = number_of_overs * 6 - balls;
    if(target-score-1 === 0){
        result=`It's a Tie`
    }
    else if (score >= target) {
        check_over_completion()
        result = `${matchDetails.bat_second} wins by ${10 - wickets} wickets! (${balls_left} balls left)`;
    } else {
        result = `${matchDetails.bat_first} wins by ${target - score - 1} runs!`;
    }
    localStorage.setItem("result",result);
    alert(result);
    location.href="summary.html";
    }

function getValidPlayerName(promptText) {
    let name;
    do {
        name = prompt(promptText);
    } while (name === null || name.trim() === "");
    return name.trim();
}

function endInnings() {
    saveLiveDataToLocalStorage();
    update_score(); 
    alert(`End of Innings ${innings}`);
    if (innings === 1) {
        update_score();
        if (striker && !batsman_data.some(b => b.name === striker.name)) {
            batsman_data.push(striker);
        }
        if (non_striker && !batsman_data.some(b => b.name === non_striker.name)) {
            batsman_data.push(non_striker);
        }
        firstInningsData={
            score:score ,
            overs:overs,
            balls:balls,
            wickets:wickets,  
            extras:extras,       
            Batsman_data:batsman_data,
            Bowler_data:bowler_data
        }
        localStorage.setItem("firstInningsData", JSON.stringify(firstInningsData));
        target = score + 1;
        localStorage.setItem("target",target);
        innings = 2;
        score = 0;
        wickets = 0;
        overs = 0;
        balls = 0;
        extras=0;
        batsman_data = [];
        bowler_data = [];
        saveLiveDataToLocalStorage();
        
        while (true) {
            strikerName = getValidPlayerName("Enter new striker for 2nd innings:");
            nonStrikerName = getValidPlayerName("Enter non-striker for 2nd innings:");
            bowlerName = getValidPlayerName("Enter first bowler for 2nd innings:");
            if (strikerName === nonStrikerName) {
                alert("Striker and non-striker cannot have the same name!");
                continue;
            }
            if (strikerName === bowlerName || nonStrikerName === bowlerName) {
                alert("Batter names cannot be the same as the bowler's name!");
                continue;
            }
        break;
        }
        striker = new batsman(strikerName);
        non_striker = new batsman(nonStrikerName);
        Bowler = new bowler(bowlerName);
        saveLiveDataToLocalStorage();
        update_score();
    } else if(innings===2) {
        innings=0;
        saveLiveDataToLocalStorage();
        update_score();
        showResult();
    }
}

function reset(){
    localStorage.clear();
    location.href="index.html";
}   

function check_over_completion() {
    saveLiveDataToLocalStorage();
    if (Bowler.balls % 6 === 0 && Bowler.balls !== 0) {
        update_score();
        overs += 1;
        let is_maiden = true;
        for (let i = 0; i < 6; i++) {
            if (Bowler.over[i] !== 0) {
                is_maiden = false;
                break;
            }
        }
        if (is_maiden) {
            Bowler.maidens += 1;
        }
        saveLiveDataToLocalStorage();
        if (!bowler_data.find(b => b.name === Bowler.name)) {
            bowler_data.push(Bowler);
        }

        if (overs === number_of_overs || wickets === 10) {
            // endInnings();
            update_score();
    setTimeout(() => {
        endInnings();

    }, 100);
        } else if (overs !== number_of_overs && innings != 0) {
            setTimeout(() => {
                const maxOversPerBowler = Math.floor(number_of_overs / 5);
                let validBowler = false;
                let newBowlerName = "";
            
                while (!validBowler) {
                    newBowlerName = prompt("Enter name of the next bowler:")?.trim();
            
                    if (!newBowlerName) {
                        alert("Bowler name can't be empty.");
                        continue;
                    }
            
                    const existingBowler = bowler_data.find(b => b.name === newBowlerName);
            
                    if (existingBowler && parseFloat(existingBowler.overs) >= maxOversPerBowler) {
                        alert(`${newBowlerName} has already bowled ${(maxOversPerBowler>0)?maxOversPerBowler:1} overs (max allowed). Choose a different bowler.`);
                        continue;
                    }
            
                    if (existingBowler) {
                        Bowler = existingBowler;
                        Bowler.over = [];
                    } else {
                        Bowler = new bowler(newBowlerName);
                        bowler_data.push(Bowler);
                        Bowler.over = [];
                    }
            
                    validBowler = true;
                }
                
                saveLiveDataToLocalStorage();
                update_score();
            }, 100);         
        }
        [striker, non_striker] = [non_striker, striker];
    }
}

function update_ball(runs, is_4 = false, is_6 = false, is_wicket = false,is_run_out=false,is_wide=false,is_no_ball=false,is_byes = false, is_leg_byes = false) {
    if (innings === 0) {
        alert("Match completed!");
        return;
    }
    let ballCommentary = "";
    if( !is_wide && !is_no_ball && !is_byes && !is_leg_byes){
        ballCommentary = `${(balls+1)%6==0?overs+1:overs}.${(balls+1)%6} ${Bowler.name} to ${striker.name}, ${runs} run(s)`;
        score += runs;
        balls += 1;
        striker.runs += runs;
        striker.balls += 1;
        if (is_4) striker._4s += 1;
        if (is_6) striker._6s += 1;
        striker.strike_rate = (striker.runs / striker.balls) * 100;

        Bowler.balls += 1;
        Bowler.overs = String(Math.floor(Bowler.balls / 6)) + "." + String(Bowler.balls % 6);
        Bowler.runs_conceded += runs;    
        Bowler.economy_rate = Bowler.balls === 0 ? 0 : (Bowler.runs_conceded / (Bowler.balls / 6));

        if(!is_wicket && !is_run_out){
            Bowler.over.push(runs);
            striker.data[Bowler.name] = runs;
        }else{
            if(is_run_out){
                do {
                    userInput=prompt("number of runs scored");  
                } while (userInput === null || userInput.trim() === ""|| isNaN(userInput));
                run_out_runs=Number(userInput);
                ballCommentary = `${(balls+1)%6==0?overs+1:overs}.${(balls+1)%6} ${Bowler.name} to ${striker.name}, Run out, ${run_out_runs} run`;
                wickets+=1;
                Bowler.over.push(`RO_${run_out_runs}`);
                striker.data[Bowler.name] = "out";
                Bowler.wickets += 1;
                striker.is_out=true;
                score+=run_out_runs;
                Bowler.runs_conceded+=run_out_runs;
                striker.runs+=run_out_runs;
                Bowler.economy_rate = Bowler.balls === 0 ? 0 : (Bowler.runs_conceded / (Bowler.balls / 6));
                striker.strike_rate = ((striker.runs / striker.balls) * 100); 

                let newBatsman=new batsman(getValidPlayerName("New batsman"));
                if (is_run_out && run_out_runs % 2 === 0) {
                    batsman_data.push(striker);
                    striker = newBatsman;
                } else {
                    batsman_data.push(non_striker);
                    non_striker = newBatsman;
                }
            }
            else if(is_next_free_hit){
                alert("Free hit! Batter can't be out this ball.");
                Bowler.over.push("W*");
            }
            else{
                ballCommentary = `${(balls+1)%6==0?overs+1:overs}.${(balls+1)%6} ${Bowler.name} to ${striker.name}, Wicket`;
                wickets+=1;
                Bowler.over.push("W");
                striker.data[Bowler.name] = "out";
                striker.is_out=true;
                Bowler.wickets += 1;
                batsman_data.push(striker);
                if(wickets!==10){
                striker = new batsman(getValidPlayerName("New batsman on strike:"));
            }}
        }
        is_next_free_hit = false;
    }else if(is_wide){
        do {
            userInput=prompt("enter wide_runs");  
        } while (userInput === null || userInput.trim() === ""|| isNaN(userInput));
        wide_run=Number(userInput);
        ballCommentary = `${(balls+1)%6==0?overs+1:overs}.${(balls+1)%6} ${Bowler.name} to ${striker.name}, wide, ${wide_run} run`;
        Bowler.over.push(`wide_${wide_run}`);
        score+=wide_run;
        score+=1;
        Bowler.runs_conceded+=wide_run;
        Bowler.runs_conceded+=1;
        extras=extras+1+wide_run;
        is_next_free_hit = false;
        Bowler.economy_rate = Bowler.balls === 0 ? 0 : (Bowler.runs_conceded / (Bowler.balls / 6));
    }else if(is_no_ball){
        do {
            userInput=prompt("enter no_ball_runs")  
        } while (userInput === null || userInput.trim() === ""|| isNaN(userInput));
        no_ball_run=Number(userInput);
        ballCommentary = `${(balls+1)%6==0?overs+1:overs}.${(balls+1)%6} ${Bowler.name} to ${striker.name}, no ball, ${no_ball_run} run`;
        Bowler.over.push(`no_ball_${no_ball_run}`);
        score+=no_ball_run;
        score+=1;
        striker.runs+=no_ball_run;
        Bowler.runs_conceded+=no_ball_run;
        Bowler.runs_conceded+=1;
        extras=extras+1;
        is_next_free_hit = true;
        Bowler.economy_rate = Bowler.balls === 0 ? 0 : (Bowler.runs_conceded / (Bowler.balls / 6));
    }
    else if (is_byes) {
        do {
            userInput=prompt("enter bye_run");  
        } while (userInput === null || userInput.trim() === ""|| isNaN(userInput));
        bye_run=Number(userInput);
        ballCommentary = `${(balls+1)%6==0?overs+1:overs}.${(balls+1)%6} ${Bowler.name} to ${striker.name}, byes, ${bye_run} run`;
        balls+=1;
        Bowler.balls+=1;
        score+=bye_run;
        Bowler.over.push(`byes_${bye_run}`);
        Bowler.overs = String(Math.floor(Bowler.balls / 6)) + "." + String(Bowler.balls % 6);
        striker.strike_rate = ((striker.runs / striker.balls) * 100);   
        extras=extras+bye_run;
        Bowler.runs_conceded += bye_run; 
        Bowler.economy_rate = Bowler.balls === 0 ? 0 : (Bowler.runs_conceded / (Bowler.balls / 6));
        is_next_free_hit = false;
    }
    else if (is_leg_byes) {
        do {
            userInput=prompt("enter leg_bye_run");  
        } while (userInput === null || userInput.trim() === ""|| isNaN(userInput));
        leg_bye_run=Number(userInput);
        ballCommentary = `${(balls+1)%6==0?overs+1:overs}.${(balls+1)%6} ${Bowler.name} to ${striker.name}, leg byes, ${leg_bye_run} run`;
        balls+=1;
        Bowler.balls+=1;
        score+=leg_bye_run;
        striker.strike_rate = ((striker.runs / striker.balls) * 100);   
        Bowler.over.push(`leg_byes_${leg_bye_run}`);
        Bowler.overs = String(Math.floor(Bowler.balls / 6)) + "." + String(Bowler.balls % 6);
        Bowler.runs_conceded += leg_bye_run; 
        extras=extras+leg_bye_run;
        Bowler.economy_rate = Bowler.balls === 0 ? 0 : (Bowler.runs_conceded / (Bowler.balls / 6));
        is_next_free_hit = false;
    }

    ballLogs.push({
        over: overs ,
        ball: balls%6,
        bowler: Bowler.name,
        batter: striker.name,
        commentary: ballCommentary
    });
    
    if (runs == 1 || runs == 3) {
        [striker, non_striker] = [non_striker, striker];
    }

    if (innings === 2 && score >= target) {
        innings=0;
        saveLiveDataToLocalStorage();
        showResult(); 
        return;
    }    
    check_over_completion();
    saveLiveDataToLocalStorage();
    update_score(); 
}

function saveLiveDataToLocalStorage() {
    localStorage.setItem("striker", JSON.stringify(striker));
    localStorage.setItem("non_striker", JSON.stringify(non_striker));
    localStorage.setItem("Bowler", JSON.stringify(Bowler));
    localStorage.setItem("batsman_data", JSON.stringify(batsman_data));
    localStorage.setItem("bowler_data", JSON.stringify(bowler_data));
    localStorage.setItem("score", score);
    localStorage.setItem("wickets", wickets);
    localStorage.setItem("balls",balls);
    localStorage.setItem("overs", overs);
    localStorage.setItem("extras",extras);
    localStorage.setItem("ballLogs", JSON.stringify(ballLogs));
    localStorage.setItem("innings", innings);
}

function retrieve_data(){
    striker = Object.assign(new batsman(), JSON.parse(localStorage.getItem("striker")));
    non_striker = Object.assign(new batsman(), JSON.parse(localStorage.getItem("non_striker")));
    Bowler = Object.assign(new bowler(), JSON.parse(localStorage.getItem("Bowler")));
    batsman_data = JSON.parse(localStorage.getItem("batsman_data")) || [];
    batsman_data = batsman_data.map(b => Object.assign(new batsman(), b));
    bowler_data = JSON.parse(localStorage.getItem("bowler_data")) || [];
    bowler_data = bowler_data.map(b => Object.assign(new bowler(), b));
    number_of_overs=Number(localStorage.getItem("number_of_overs")) || 2;
    score = Number(localStorage.getItem("score")) || 0;
    wickets = Number(localStorage.getItem("wickets")) || 0;
    overs = Number(localStorage.getItem("overs")) || 0;
    balls=Number(localStorage.getItem("balls")) || 0;
    innings=Number(localStorage.getItem("innings"))||0;
    extras=Number(localStorage.getItem("extras"))||0;
    target=Number(localStorage.getItem("target"))||0;

    firstInningsData = JSON.parse(localStorage.getItem("firstInningsData")) || {};
    firstInningsBatting = (firstInningsData.Batsman_data || []).map(
        b => Object.assign(new batsman(), b)
    );
    firstInningsBowling = (firstInningsData.Bowler_data || []).map(
        b => Object.assign(new bowler(), b)
    );
    firstInningsScore = firstInningsData.score || 0;
    firstInningsWickets = firstInningsData.wickets || 0;
    firstInningsOvers = firstInningsData.overs || 0;
    firstInningsBalls = firstInningsData.balls || 0;
    firstInningsExtras = firstInningsData.extras || 0;
}

if(true){
    if (document.getElementById('0_runs')) {
        document.getElementById('0_runs').addEventListener("click", () => update_ball(0));
    }
    if (document.getElementById('1_run')) {
        document.getElementById('1_run').addEventListener("click", () => update_ball(1));
    }
    if (document.getElementById('2_runs')) {
        document.getElementById('2_runs').addEventListener("click", () => update_ball(2));
    }
    if (document.getElementById('3_runs')) {
        document.getElementById('3_runs').addEventListener("click", () => update_ball(3));
    }
    if (document.getElementById('4_runs')) {
        document.getElementById('4_runs').addEventListener("click", () => update_ball(4, true));
    }
    if (document.getElementById('6_runs')) {
        document.getElementById('6_runs').addEventListener("click", () => update_ball(6, false, true));
    }
    if (document.getElementById('wicket')) {
        document.getElementById('wicket').addEventListener("click", () => update_ball(0, false, false, true));
    }
    if (document.getElementById('run_out')) {
        document.getElementById('run_out').addEventListener("click", () => update_ball(0, false, false,false,true));
    }
    if (document.getElementById('wide')) {
        document.getElementById('wide').addEventListener("click", () => update_ball(0,false, false, false,false,true));
    }
    if (document.getElementById('no_ball')) {
        document.getElementById('no_ball').addEventListener("click", () => update_ball(0, false,false, false, false,false,true ));
    }
    if (document.getElementById('byes')) {
        document.getElementById('byes').addEventListener("click", () => update_ball(0, false,false, false, false,false,false,true ));
    }
    if (document.getElementById('leg_byes')) {
        document.getElementById('leg_byes').addEventListener("click", () => update_ball(0, false,false, false, false,false,false,false,true ));
    }
}

window.addEventListener("DOMContentLoaded", () => {
    const path = location.pathname;

    // For live.html
    if (path.includes("live.html")) {
        try {
            retrieve_data();
            ballLogs = JSON.parse(localStorage.getItem("ballLogs")) || [];
            update_score();
        } catch (error) {
            console.error("Error loading match details:", error);
        }
        }

    // For scorecard.html
    if (path.includes("scorecard.html")) {
        const MatchDetails = JSON.parse(localStorage.getItem("match_details"));
        bat_first=MatchDetails.bat_first;
        bat_second=MatchDetails.bat_second;
        retrieve_data();

        if (striker && !batsman_data.some(b => b.name === striker.name)) {
            batsman_data.push(striker);
        }
        if (non_striker && !batsman_data.some(b => b.name === non_striker.name)) {
            batsman_data.push(non_striker);
        }
        if (Bowler && !bowler_data.find(b => b.name === Bowler.name)) {
            bowler_data.push(Bowler);
        }

        document.getElementById("bat1").innerText=`${bat_first}\nBatters`
        document.getElementById("bat2").innerText=`${bat_second}\nBatters`
        document.getElementById("bowl1").innerText=`${bat_second}\nBowlers`
        document.getElementById("bowl2").innerText=`${bat_first}\nBowlers`
        
        function batsman_table(row,bat){
            row.insertCell().innerText = bat.name;
            row.insertCell().innerText = bat.runs;
            row.insertCell().innerText = bat.balls;
            row.insertCell().innerText = bat._4s;
            row.insertCell().innerText = bat._6s;
            row.insertCell().innerText = Number(bat.strike_rate).toFixed(2);
            row.insertCell().innerText = bat.is_out ? "Out" : "Not Out";
        }

        const battingTable = document.getElementById("batting_table");
        batsman_data.forEach(bat => {
            let row = battingTable.insertRow();
            batsman_table(row,bat);
        });
        let extrasRow = battingTable.insertRow();
        let cell = extrasRow.insertCell();
        cell.innerText="Extras";
        let e_cell=extrasRow.insertCell();
        e_cell.innerText=extras;

        const firstInningsBattingTable = document.getElementById("first_innings_batting_table");
        firstInningsBattingTable.hidden=true;
        if(innings===2 || innings===0){
            firstInningsBattingTable.hidden=false;
            firstInningsBatting.forEach(bat => {
            let row = firstInningsBattingTable.insertRow();
            batsman_table(row,bat);
        });}

        let extrasRow1 = firstInningsBattingTable.insertRow();
        let cell1 = extrasRow1.insertCell();
        cell1.innerText="Extras";
        let e_cell1=extrasRow1.insertCell();
        e_cell1.innerText=firstInningsExtras;
        
        function bowlers_table(row,bowl){
            row.insertCell().innerText = bowl.name;
            row.insertCell().innerText = bowl.overs;
            row.insertCell().innerText = bowl.maidens;
            row.insertCell().innerText = bowl.runs_conceded;
            row.insertCell().innerText = bowl.wickets;
            row.insertCell().innerText = bowl.economy_rate;
        }

        const bowlingTable = document.getElementById("bowling_table");
        bowler_data.forEach(bowl => {
            let row = bowlingTable.insertRow();
            bowlers_table(row,bowl);
        });
        const firstInningsBowlingTable = document.getElementById("first_innings_bowling_table");
        firstInningsBowlingTable.hidden=true;
        if(innings===2 || innings===0){
            firstInningsBowlingTable.hidden=false;
            firstInningsBowling.forEach(bowl => {
            let row = firstInningsBowlingTable.insertRow();
            bowlers_table(row,bowl);
        });}

        document.getElementById("show_score").innerText = (innings===1) ? `${bat_first} score: ${score}/${wickets} in ${overs}.${balls%6} overs`: `${bat_second} score: ${score}/${wickets} in ${overs}.${balls%6} overs`
    }

    if (path.includes("index.html")) {
        try {
            const MatchDetails = JSON.parse(localStorage.getItem("match_details"));
            const  TotalOvers= Number(localStorage.getItem("number_of_overs")) || 2;
            score = Number(localStorage.getItem("score")) || 0;
            balls=Number(localStorage.getItem("balls")) || 0;
        
            document.getElementById("team1").value = MatchDetails.Team1;
            document.getElementById("team2").value = MatchDetails.Team2;
            document.getElementById("toss_winner").value = MatchDetails.Toss_winner ;
            document.getElementById("toss_decision").value = MatchDetails.Toss_decision;

            if (TotalOvers) {
                document.getElementById("total_overs").value = TotalOvers;
            }
        } catch (error) {
            console.error("Error loading match details:", error);
        }
    }

        if (path.includes("summary.html")) {
            if(document.getElementById("match_result")){
                output=localStorage.getItem("result");
                document.getElementById("match_result").innerText=output;
            }
        }
});
