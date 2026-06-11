const { spawnSync } = require("child_process")

const getGitDiff = () => {
    const res = spawnSync('git', ['diff', 'admin-app/src/dataconnect-generated'], {
        cwd: "../",
        encoding: "utf-8"
    })
    return res.stdout
}

let counter = 0;
let diff = getGitDiff()

while (diff === "") {
    console.log('-- run "firebase dataconnect:sdk:generate"')
    counter += 1
    spawnSync('firebase', ["dataconnect:sdk:generate"], {
        cwd: "../"
    })

    diff = getGitDiff()
    console.log(`--- retry ${counter}`)
}

const firebaseVersion = spawnSync('firebase', ["--version"], { encoding: "utf-8" }).stdout.trim()
console.log("--------------- git diff ---------------")
console.log(diff)
console.log("--------------- git diff ---------------")

console.log(`--- ran "firebase dataconnect:sdk:generate" ${counter} times with ${firebaseVersion} before changes occurred`)