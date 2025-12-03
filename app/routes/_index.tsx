import { redirect } from "@remix-run/react";

export const loader = () => {
	return redirect("https://shorts33.com/");
};

export default function Index() {
	return <div>'Whatever you put here will not be shown'</div>;
}
