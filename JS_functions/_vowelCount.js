let word = "Abhinav";
let vowels = ['a','e', 'i', 'o', 'u', 'A', 'E', 'I', 'O', 'U']

function vowelCount(string){
    let count =0;
    // let letter = string[i]
    for(let i=0; i < string.length; i++){
        for(let j = 0; j<vowels.length; j++){
            if(vowels[j] == string[i]){
                count++;
                break;
            }
        }
    }
    console.log(count)
}

vowelCount(word);
