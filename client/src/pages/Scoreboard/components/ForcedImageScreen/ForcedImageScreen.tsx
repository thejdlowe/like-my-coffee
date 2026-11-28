export const ForcedImageScreen = ({ image }: { image: string }) => {
	return (
		<center>
			<img
				alt=""
				style={{
					width: "100wh",
					height: "95vh",
					marginLeft: "auto",
					marginRight: "auto",
				}}
				src={`../media/${image}`}
			/>
		</center>
	);
};
