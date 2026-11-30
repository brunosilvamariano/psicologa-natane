import { getSocialFeed } from '../social-feed';
import SocialFeedSection from '../SocialFeedSection';
export default async function HomeSocial() { return <SocialFeedSection feed={await getSocialFeed()} />; }
