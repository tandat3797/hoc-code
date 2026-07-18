import { useState } from "react";
import { Rating } from "react-simple-star-rating";

export default function Rate() {
    
    const [rating, setRating] = useState(0);

    const handleRating = (rate) => {
        setRating(rate);
    };


    return (
        <div>
            <Rating>
                onClick= {handleRating}
                ratingValue={rating}
                size={35}
                transition
                fillColor="gold"
                emptyColor="gray"
            </Rating>
        </div>
    );

}