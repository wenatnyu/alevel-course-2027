import { CourseDirectory } from "./_components/course-directory";

export const dynamic = "force-static";

export default function Home() {
  return <CourseDirectory stage="AS" />;
}
