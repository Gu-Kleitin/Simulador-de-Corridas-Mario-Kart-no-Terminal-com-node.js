const player1 = {
    NOME: "Mario",
    VELOCIDADE: 4,
    MANOBRABILIDADE: 3,
    PODER: 3,
    PONTOS: 0,
};

const player2 = {
    NOME: "Luigi",
    VELOCIDADE: 3,
    MANOBRABILIDADE: 4,
    PODER: 4,
    PONTOS: 0,
};

async function rollDice(){
    return Math.floor(Math.random() * 6) + 1;
};

async function getRandomBlock(){
    let random = Math.random();
    let result;

    switch(true){
        case random < 0.33:
            result = "RETA";
            break;
        case random >= 0.33 && random < 0.66:
            result = "CURVA";
            break;
        default:
            result = "CONFRONTO";
            break;
    };
    return result;
}

async function logRollResult(characterName, block, resultDice, attribute){
    console.log(`${characterName} 🎲rolou um dado de ${block} ${resultDice} + ${attribute} = ${
        resultDice + attribute
    } `);
}

async function playRaceEngine(character1, character2){
    for(let round = 1; round <= 5; round++){
        console.log(`🏁🏎️ Rodada ${round} 🏎️🏁`);

        let block = await getRandomBlock();
        console.log(`Bloco sorteado: ${block}\n`);

        let resultDice1 = await rollDice();
        let resultDice2 = await rollDice();

        let totalSkillTest1 = 0;
        let totalSkillTest2 = 0;

        if(block === "RETA"){
            totalSkillTest1 = resultDice1 + character1.VELOCIDADE;
            totalSkillTest2 = resultDice2 + character2.VELOCIDADE;
            
            await logRollResult(
                character1.NOME, 
                "velocidade", 
                resultDice1, 
                character1.VELOCIDADE
            );
            
            await logRollResult(
                character2.NOME, 
                "velocidade", 
                resultDice2, 
                character2.VELOCIDADE
            );
        }
        else if(block === "CURVA"){
            totalSkillTest1 = resultDice1 + character1.MANOBRABILIDADE;
            totalSkillTest2 = resultDice2 + character2.MANOBRABILIDADE;

            await logRollResult(
                character1.NOME, 
                "manobrabilidade", 
                resultDice1, 
                character1.MANOBRABILIDADE
            );
            
            await logRollResult(
                character2.NOME, 
                "manobrabilidade", 
                resultDice2, 
                character2.MANOBRABILIDADE
            );
        }
        else{
            let powerResult1 = resultDice1 + character1.PODER;
            let powerResult2 = resultDice2 + character2.PODER;

            console.log(`${character1.NOME} confrontou com ${character2.NOME}🥊🥊`);

            await logRollResult(
                character1.NOME, 
                "poder", 
                resultDice1, 
                character1.PODER
            );
            
            await logRollResult(
                character2.NOME, 
                "poder", 
                resultDice2, 
                character2.PODER
            );

            if(powerResult1 > powerResult2 && character2.PONTOS > 0){
                console.log(
                    `${character1.NOME} Venceu o confronto🏅!\n${character2.NOME} perdeu 1 ponto🐢`
                );
                character2.PONTOS--;
            }
            if(powerResult2 > powerResult1 && character1.PONTOS > 0){
                console.log(
                    `${character2.NOME} Venceu o confronto🏅!\n${character1.NOME} perdeu 1 ponto🐢`
                );
                character1.PONTOS--;
            }
            
            console.log(
                powerResult2 === powerResult1? "O Confronto deu empate🙅" : ""
            ); 
        }

        if(totalSkillTest1 > totalSkillTest2){
            console.log(`${character1.NOME} marcou um ponto🏅!`);
            character1.PONTOS++;
        }
        else if(totalSkillTest2 > totalSkillTest1){
            console.log(`${character2.NOME} marcou um ponto🏅!`);
            character2.PONTOS++;
        }
        console.log("---------------------------------------------\n");
    };
        
};

async function declareWinner(character1, character2){
    console.log("Resultado da partida:");
    console.log(`${character1.NOME}: ${character1.PONTOS} pontos`);
    console.log(`${character2.NOME}: ${character2.PONTOS} pontos`);

    if(character1.PONTOS > character2.PONTOS)
        console.log(`\n${character1.NOME} venceu a corrida! Parabéns🏆\n`);
    else if(character2.PONTOS > character1.PONTOS)
        console.log(`\n${character2.NOME} venceu a corrida! Parabéns🏆\n`);
    else
        console.log("A partida deu empate\n");
};

(async function main(){
    console.log(
        `\n🏁🚨Corrida entre ${player1.NOME} e ${player2.NOME} começando 🏁🚨\n`
    );
    await playRaceEngine(player1, player2);
    await declareWinner(player1, player2);
})();
