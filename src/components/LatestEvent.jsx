import pic1 from "../assets/pic1.jpg";
import pic2 from "../assets/pic2.jpg";

export default function LatestEvent() {
  return (
    <section>
      <h2>Latest Event</h2>

      <p>
        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Omnis animi
        laudantium eos atque sed debitis eum deleniti cumque saepe aut
        voluptatibus, dolores commodi corporis quibusdam numquam perferendis,
        molestias tenetur suscipit!.
      </p>

      <img src={pic1} width="267" alt="Event photo 1" />
      <img src={pic2} width="600" alt="Event photo 2" />
    </section>
  );
}