class ExpressError extends Error{
    constructor(statusCode,message){ // <-- Fixed
        super();
        this.statusCode=statusCode; // <-- Fixed
        this.message=message;
    }
}

module.exports=ExpressError;