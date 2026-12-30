
function LeetCodeRing({ data }) {

  const radius = 85;

  const circumference = 2 * Math.PI * radius;

  const total = data.totalSolved || 1;

  const easyLength =
    (data.easySolved / total) * circumference;

  const mediumLength =
    (data.mediumSolved / total) * circumference;

  const hardLength =
    (data.hardSolved / total) * circumference;

  return (

    <svg
      viewBox="0 0 220 220"
      className="mx-auto w-full max-w-[300px]"
      role="img"
      aria-label={`${data.totalSolved} problems solved`}
    >

      {/* Background Circle */}

      <circle
        cx="110"
        cy="110"
        r={radius}
        fill="none"
        stroke="#333333"
        strokeWidth="10"
      />

      {/* Easy */}

      <circle
        cx="110"
        cy="110"
        r={radius}
        fill="none"
        stroke="#EDE4D3"
        strokeWidth="10"
        strokeDasharray={`${easyLength} ${circumference}`}
        transform="rotate(-90 110 110)"
      />

      {/* Medium */}

      <circle
        cx="110"
        cy="110"
        r={radius}
        fill="none"
        stroke="#B59B7B"
        strokeWidth="10"
        strokeDasharray={`${mediumLength} ${circumference}`}
        strokeDashoffset={-easyLength}
        transform="rotate(-90 110 110)"
      />

      {/* Hard */}

      <circle
        cx="110"
        cy="110"
        r={radius}
        fill="none"
        stroke="#78634C"
        strokeWidth="10"
        strokeDasharray={`${hardLength} ${circumference}`}
        strokeDashoffset={
          -(easyLength + mediumLength)
        }
        transform="rotate(-90 110 110)"
      />

      {/* Total Solved */}

      <text
        x="110"
        y="110"
        textAnchor="middle"
        fill="#EDE4D3"
        fontSize="48"
        fontFamily="Cormorant Garamond"
      >
        {data.totalSolved}
      </text>

      <text
        x="110"
        y="135"
        textAnchor="middle"
        fill="#B59B7B"
        fontSize="11"
        letterSpacing="3"
      >
        SOLVED
      </text>

    </svg>

  );
}

export default LeetCodeRing;
