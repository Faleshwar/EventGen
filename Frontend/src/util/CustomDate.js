
class CustomDate{

    

    constructor(initialTime){
        this._currentTime = Date.now();
        this._initialTime = initialTime;
    }

    getCurrentMillis(){
        return this._currentTime;
    }

   isAfter(){
    return this._currentTime > (this._initialTime + (10*60*60*1000));
   }


}

export default CustomDate;