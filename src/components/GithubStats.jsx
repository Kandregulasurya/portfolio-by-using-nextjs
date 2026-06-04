import {
  GitBranch,
  FolderGit2,
  Activity,
} from "lucide-react";

import { FaGithub } from "react-icons/fa";

export default function GithubStats() {
  return (
    <section
      id="github"
      className="py-20 bg-[#fafafa]"
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8 lg:px-12">

        {/* Heading */}
        <div className="text-center mb-14">
          <span className="text-indigo-600 font-semibold">
            GITHUB PROFILE
          </span>

          <h2 className="text-4xl font-bold mt-3">
            GitHub Statistics
          </h2>

          <p className="mt-4 text-gray-500">
            My coding activity and contributions.
          </p>
        </div>

        {/* Stats Cards */}
        <div
          className="
          grid
          grid-cols-2
          lg:grid-cols-4
          gap-6
          mb-10
          "
        >

          <div className="github-card text-center">
            <FolderGit2
              size={28}
              className="mx-auto text-indigo-600"
            />

            <h3 className="text-4xl font-bold mt-4">
              25+
            </h3>

            <p className="text-gray-500 mt-2">
              Repositories
            </p>
          </div>

          <div className="github-card text-center">
            <GitBranch
              size={28}
              className="mx-auto text-purple-600"
            />

            <h3 className="text-4xl font-bold mt-4">
              10+
            </h3>

            <p className="text-gray-500 mt-2">
              Projects
            </p>
          </div>

          <div className="github-card text-center">
            <Activity
              size={28}
              className="mx-auto text-green-600"
            />

            <h3 className="text-4xl font-bold mt-4">
              100+
            </h3>

            <p className="text-gray-500 mt-2">
              Commits
            </p>
          </div>

          <div className="github-card text-center">
            <FaGithub
  size={28}
  className="mx-auto text-gray-800"
/>

            <h3 className="text-4xl font-bold mt-4">
              300+
            </h3>

            <p className="text-gray-500 mt-2">
              Contributions
            </p>
          </div>

        </div>

        {/* Contribution Graph */}

        <div className="github-card p-6">

          <h3 className="text-xl font-semibold mb-6">
            Contribution Activity
          </h3>

          <img
            src="https://ghchart.rshah.org/kandregulasurya"
            alt="GitHub Contributions"
            className="w-full rounded-xl"
          />

        </div>

      </div>
    </section>
  );
}