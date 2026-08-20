import React, { useEffect, useState } from "react";

const Detailed = () => {
	return (
		<div className="detailed_page_container">
			<div className="item_details item_details--info">
				<h4>About the designer</h4>
				<p>
					Frank Tjepkema is a Dutch designer based in Amsterdam. After growing
					up in Geneva, Brussels and New York Frank Tjepkema settled in the
					Netherlands where he graduated cum laude from the Design Academy in
					Eindhoven and obtained an MA Degree from the Sandberg Instituut in
					Amsterdam.
				</p>
				<p>
					Frank’s work can be found in the world’s most influential galleries
					including Tajan in Paris, Droog in Amsterdam, and in major design
					exhibitions such as the Museum fur Kunst und Gewerbe in Hamburg, the
					Centre Pompidou in Paris, the Cooper Hewitt and the Museum of Art and
					Design in New York.
				</p>
				<p>
					“I seek to create a body of work that reflects contemporary society,
					the times we live in.”
				</p>
			</div>
			<div className="item_details item_details--collection">
				<h4>About the collection</h4>
				<p>
					Blossom shows refined femininity through detailed craftsmanship. Named
					after the flowering part of a plant, this collection captures the time
					of the year when the air is perfumed with the scent of blossoming
					nature, celebrating flourishing life.
				</p>
				<p>
					At DDNA we produce 100% conflict-free and ethical jewelry. Therefore
					we are making sure that every step in the journey of our product
					contributes to a better world. We stand for true craftsmanship,
					starting with responsibly sourced high-quality raw materials which
					continues through the creation of your final piece of jewelry.
				</p>
			</div>
		</div>
	);
};
export default Detailed;
