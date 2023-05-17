import { UserButton } from "@clerk/nextjs";

export default function Account() {
return (
<>
	<header>
		<UserButton />
    </header>
    <div>Your page&apos;s content can go here.</div>
    </>
    );
    }