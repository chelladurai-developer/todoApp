
class MyArray {
    publicVariable;
    #privateVariable;
    #items;
    // #len = this.#items.length;
    constructor(...values) {
        this.#items = values;
    }
    #getLength(){
        return this.#items.length;
    }
    toPrint(){
        console.log("Parent ",this.#items);
    }
    out(){
        console.log("length ",this.#items.getLength())
        console.log("This Items : ",this.#items)
    }
    myFill(value, start, end) {
        let s = start;
        let e = end;
        if(value == undefined){
            return this;
        }
        else if(start == undefined){
            s = 0;
        }
        else if(end == undefined){
            e = this.#items.length;
        }
        for (let i = s; i < e; i++) {
            this.#items[i] = value;
        }
        return this;
    }
    myAverage(){
        let sum = 0;
        for (let i = 0; i < this.#items.length; i++) {
            sum += this.#items[i];
        }
        return sum/this.#items.length;
    }
    myConcat(...args) {
        if(args == undefined){
            return this.#items;
        }
        const result = [...this.#items];
        for (let item of args) {
            result.push(...item);
        }
        return result;
    }
    myReverse(){
        let result = [];
        for(let i = this.#items.length ;i>=0;i--){
            result.push(this.#items[i]);
        }
        return result;
    }
    myFilter(callback){
        try{
            let result = [];
            for(let i = 0 ; i < this.#items.length ; i++){
                if(callback(this.#items[i], i)){
                    result.push(this.#items[i]);
                }
            }
            return result;
        }catch{
            return "Syntax error : invlid function property"
        }
    }
     myEvery(callback){
        try{
            for(let i = 0 ; i < this.#items.length ; i++){
                if(!callback(this.#items[i], i)){
                    return false;
                }
            }
            return true;
        }catch{
            return "Syntax error : invlid function property"
        }
    }
    myLast() {
        if(this.#items.length == 0){
            return "The list is empty";
        }
        return this.#items[this.#items.length - 1];
    }
    myKeys() {
        let result = [];
        for (let i = 0; i < this.#items.length; i++) {
            result.push(i);

        };
        return result;
    }

    myValues() {
        let result = [];
        for (let i = 0; i < this.#items.length; i++) {
            result.push(this.#items[i]);

        };
        return result;
    }

    myEntries() {
        let result = [];
        for (let i = 0; i < this.#items.length; i++) {
            result.push([i,this.#items[i]]);

        };
        return result;
    }
}

class MyMath{
   
    static sqrt(number){
        if(number<0 || number == undefined){
            return NaN;
        }
        return number**0.5;
    }

    static pow(number1,number2){
        try{
            return number1**number2;
        }catch{
            return "Invalid input"
        }
    }
}

// console.log(MyMath.sqrt(121))
class MyStringArray extends MyArray{
    #str;
    constructor(strCon){
        super(strCon);
        let arr = [];
        for(let i = 0 ; i < strCon.length ; i++){
            arr.push(strCon[i]);
        }
        this.#str = arr;
    }
     getLength(){
        console.log(this.#str.length);
    }
    getLength(){
        console.log("Polymorphism applied")
    }
    getLength(sample){
        console.log("Polymorphism applied with one variable")
    }
    toPrint(){
        console.log("child ",this.#str);
    }
}


const parent = new MyArray(1,2,3);
const child = new MyStringArray("Zoho School");
parent.toPrint();
child.getLength();




