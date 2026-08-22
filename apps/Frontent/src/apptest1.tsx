// import { useEffect, useState } from "react";
// import axios from "axios";

// type Issue = {
//     id: number;
//     title: string;
//     section: "todo" | "in_progress" | "complete";
// };

// const BACKEND_URL = "http://localhost:3000";

// function App() {
//     const [issues, setIssues] = useState<Issue[]>([]);

//     // Fetch issues
//     const fetchIssues = async () => {
//         try {
//             const response = await axios.get(
//                 `${BACKEND_URL}/api/v1/issues`
//             );

//             setIssues(response.data);
//         } catch (error) {
//             console.error("Failed to fetch issues:", error);
//         }
//     };

//     // Fetch issues initially and every 2 seconds
//     useEffect(() => {
//         fetchIssues();

//         const interval = setInterval(() => {
//             fetchIssues();
//         }, 2000);

//         // Cleanup interval
//         return () => {
//             clearInterval(interval);
//         };
//     }, []);

//     return (
//         <div
//             style={{
//                 display: "flex",
//                 gap: "20px",
//                 padding: "20px",
//             }}
//         >
//             <Column
//                 title="TODO"
//                 section="todo"
//                 issues={issues}
//                 onIssueAdded={fetchIssues}
//             />

//             <Column
//                 title="IN PROGRESS"
//                 section="in_progress"
//                 issues={issues}
//                 onIssueAdded={fetchIssues}
//             />

//             <Column
//                 title="COMPLETE"
//                 section="complete"
//                 issues={issues}
//                 onIssueAdded={fetchIssues}
//             />
//         </div>
//     );
// }

// type ColumnProps = {
//     title: string;
//     section: Issue["section"];
//     issues: Issue[];
//     onIssueAdded: () => void;
// };

// function Column({
//     title,
//     section,
//     issues,
//     onIssueAdded,
// }: ColumnProps) {
//     const [issueTitle, setIssueTitle] = useState("");

//     const addIssue = async () => {
//         if (!issueTitle.trim()) {
//             return;
//         }

//         try {
//             await axios.post(`${BACKEND_URL}/api/v1/issues`, {
//                 title: issueTitle,
//                 section: section,
//             });

//             // Clear input
//             setIssueTitle("");

//             // Fetch latest issues
//             onIssueAdded();
//         } catch (error) {
//             console.error("Failed to add issue:", error);
//         }
//     };

//     const filteredIssues = issues.filter(
//         (issue) => issue.section === section
//     );

//     return (
//         <div
//             style={{
//                 flex: 1,
//                 border: "1px solid #ccc",
//                 padding: "20px",
//                 minHeight: "500px",
//             }}
//         >
//             <h2>{title}</h2>

//             <div style={{ display: "flex", gap: "10px" }}>
//                 <input
//                     type="text"
//                     placeholder="Enter issue title"
//                     value={issueTitle}
//                     onChange={(e) => setIssueTitle(e.target.value)}
//                     onKeyDown={(e) => {
//                         if (e.key === "Enter") {
//                             addIssue();
//                         }
//                     }}
//                 />

//                 <button onClick={addIssue}>
//                     Add Issue
//                 </button>
//             </div>

//             <div style={{ marginTop: "20px" }}>
//                 {filteredIssues.map((issue) => (
//                     <Card
//                         key={issue.id}
//                         title={issue.title}
//                     />
//                 ))}
//             </div>
//         </div>
//     );
// }

// type CardProps = {
//     title: string;
// };

// function Card({ title }: CardProps) {
//     return (
//         <div
//             style={{
//                 border: "1px solid black",
//                 padding: "20px",
//                 margin: "10px 0",
//                 borderRadius: "5px",
//                 backgroundColor: "#fff",
//             }}
//         >
//             {title}
//         </div>
//     );
// }

// export default App;