import rateLimit from 'express-rate-limit';

const aiLimiter = rateLimit({
    windowMs: 60 * 1000, // 1 minute
    limit: 5, // Limit each IP to 5 requests per windowMs
    message: {
        
        message: "Too many requests from this IP, please try again after a minute."
    }
});

export default aiLimiter;