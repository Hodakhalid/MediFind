import { Star } from "lucide-react";

export default function Reviews() {
  const reviews = [
    {
      name: "Hoda Ahmed",
      date: "12 May 2024",
      rating: 5,
      comment:
        "Very fast service and the staff are very helpful.",
    },
    {
      name: "Ahmed Khaled",
      date: "08 May 2024",
      rating: 5,
      comment:
        "Good pharmacy and prices are reasonable.",
    },
    {
      name: "Menna Tarek",
      date: "05 May 2024",
      rating: 4,
      comment:
        "They always have my medicines available.",
    },
  ];

  const ratingData = [
    { star: 5, count: 81 },
    { star: 4, count: 27 },
    { star: 3, count: 8 },
    { star: 2, count: 2 },
    { star: 1, count: 2 },
  ];

  return (
    <div>

      <div className="page-header">
        <div>
          <h1>Reviews & Feedback</h1>

          <p>
            See what patients say about your pharmacy
          </p>
        </div>
      </div>

      <div className="review-overview">

        <div className="rating-main">

          <div className="rating-number">
            4.7
          </div>

          <div className="stars">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                size={16}
                fill="currentColor"
              />
            ))}
          </div>

          <span className="review-count">
            120 Reviews
          </span>

        </div>

        <div className="rating-bars">

          {ratingData.map((item) => (
            <div
              key={item.star}
              className="rating-row"
            >
              <span>{item.star}★</span>

              <div className="rating-bar">
                <div
                  className="rating-fill"
                  style={{
                    width: `${(item.count / 120) * 100}%`,
                  }}
                />
              </div>

              <span>{item.count}</span>
            </div>
          ))}

        </div>

      </div>

      <div className="review-grid">

        {reviews.map((review) => (
          <div
            key={review.name}
            className="review-card"
          >

            <div className="review-card-header">

              <div>
                <h4 className="review-name">
                  {review.name}
                </h4>

                <span className="review-date">
                  {review.date}
                </span>
              </div>

              <div className="stars">

                {Array.from({
                  length: review.rating,
                }).map((_, index) => (
                  <Star
                    key={index}
                    size={14}
                    fill="currentColor"
                  />
                ))}

              </div>

            </div>

            <p className="review-comment">
              {review.comment}
            </p>

          </div>
        ))}

      </div>

    </div>
  );
}