import React from "react";
import styles from "./Card.module.css";

const Card = (props) => {
	console.log(props);

	return (
		<div className={styles.container}>
			<div className={styles.inner}>
				<img src={props.image} alt="" className={styles.img} />
				<h1>{props.user}</h1>
				<h4 className={styles.subHeading}>{props.designation}</h4>
				<p className={styles.desc}>
					Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorum
					voluptas iste molestiae?
				</p>
				<button className={styles.btn}>View Profile</button>
			</div>
		</div>
	);
};

export default Card;
