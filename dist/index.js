#!/usr/bin/env node
import { Command } from 'commander';
const program = new Command();
program.name('GitHub Trending Tracker').version('1.0.0').option(`-d,--duration <string>`, `Specifies the time`, false).option(`-l, --limit <number>`, `Specifices the # of repos`, false).action(async (options) => {
    const duration = options.duration ? `week` : options.duration;
    const limit = options.limit ? Math.round(options.limit) : 10;
    const repos = await fetchData(duration, limit);
    for (const repo of repos) {
        console.log(repo.name);
    }
});
async function fetchData(duration, limit) {
    const fetchOptions = {
        method: "GET"
    };
    const response = await fetch(`https://api.github.com/search/repositories?q=react&sort=stars&order=asc`, fetchOptions);
    if (!response.ok) {
        console.log(`Error: ${response.status}`);
        process.exit(1);
    }
    const data = await response.json();
    return data.items;
}
program.parse();
//# sourceMappingURL=index.js.map