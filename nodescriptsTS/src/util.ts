import axios from 'axios';

const insertLineToStr = (text:string, host_str:string = "") => {
    console.log(text);
    return host_str.concat(text, '\n');
}

const git = {
    labelIssue : async (label:string) => {
        try{
            return await axios.post(`https://api.github.com/repos/Duet3D/PluginRepository/issues/${process.env.GITHUB_ISSUE}/labels`, {"labels":[label]}, 
            {
                headers: {
                    'Authorization' : `Bearer ${process.env.GITHUB_TOKEN}`,
                    "Accept": "application/vnd.github+json"
                }
            })
        }
        catch(e){
            return e
        }
    },
    commentIssue : async (comment:string) => {
        console.log(comment)
        return await axios.post(`https://api.github.com/repos/Duet3D/PluginRepository/issues/${process.env.GITHUB_ISSUE}/comments`, JSON.stringify({"body":`${comment}`}), 
        {
            headers: {
                'Authorization' : `Bearer ${process.env.GITHUB_TOKEN}`,
                "Accept": "application/vnd.github+json"
            }
        })
    }
}

const isUserCollaborator = async () => {    
    try{
        const {status} = await axios.get(`https://api.github.com/repos/Duet3D/PluginRepository/collaborators/${process.env.GITHUB_USER}`, 
        {
            headers: {
                'Authorization' : `Bearer ${process.env.GITHUB_TOKEN}`,
                "Accept": "application/vnd.github+json"
            }
        })
        if(status == 204){
            return true;
        }
        return false;
    }
    catch(e){
        console.log(e)
        return false;
    }

}

const isUserOrgMember = async () => {    
    try{
        const {status} = await axios.get(`https://api.github.com/orgs/Duet3D/members/${process.env.GITHUB_USER}`, 
        {
            headers: {
                'Authorization' : `Bearer ${process.env.PAT_DUET3D_ADMIN_ORG_READ}`,
                "Accept": "application/vnd.github+json"
            }
        })
        if(status == 204){
            return true;
        }
        return false;
    }
    catch(e){
        console.log(e)
        return false;
    }

}

const downloadFile = async (url:string, dest:string) => {
    console.log("Downloading file from URL: ")
    console.log(url);
    const fs = require('fs');
    try{
        const {data} = await axios.get(url, {responseType: 'stream'});
        return await new Promise((resolve, reject) => {
            const file = fs.createWriteStream(dest);
            data.on('error', reject);
            file.on('error', reject);
            file.on('finish', () => resolve(true));
            data.pipe(file);
        });
    }
    catch(e){
        console.log("Error downloading File:")
        console.log(e)
        return false;
    }

}

// sourcemaps ship as a separate <id>-<version>-srcmap.zip holding no manifest
// a build for another platform version adds a further suffix, so the primary plugin zip has the shortest name
const getPluginAsset = (release) => (((release || {}).assets) || []).filter(asset => /\.zip$/i.test(asset.name) && !/-srcmap\.zip$/i.test(asset.name)).sort((a, b) => a.name.length - b.name.length)[0];

const isFirstCharNum = (str:string) => {
	return (str && str.match(/^\d+/) || [])[0] != undefined
}

const checkFile = {
    local: (path:string) => {
        const fs = require('fs')
        try {
            if (fs.existsSync(path)) {
                return true
            }
            else{
                return false
            }
        } catch(err) {
            return false
        }
    },
    remote: async (url:string) => {
        try{
            const {status} = await axios.get(url);
            return status == 200
        }
        catch(e){
            const {response} = e;
            return false

        }
    }
}

const fetchURL = async (url) => {
    const {data} = await axios.get(url);
    return data;
}

const exitProcess = async (msg:string, checklog:string) => {
    console.log(msg);

    let checklog_out = insertLineToStr(msg, checklog);

    const res_1 = await git.labelIssue('not-listed');
    const res_2 = await git.commentIssue(checklog_out);
    process.exit(1);
}


const readFile = {
    JSON: async (path:string) => {
        const fs = require('fs');
        return new Promise((resolve, reject) => {
            fs.readFile(path, (err, data) => {
                if (err) reject(err);
                try{
                    resolve(JSON.parse((data||"").toString()));
                }
                catch(e){
                    console.log("Error readFile for path - ", path);
                    console.log(e);
                    resolve(false);
                }

            });
        });    
    },
    TEXT: async (path:string) => {
        const fs = require('fs');
        return new Promise((resolve, reject) => {
            fs.readFile(path, (err, data) => {
                if (err) reject(err);
                resolve(data.toString());
            });
        });
    }
}


const writeFile = {
    writeJSON: (json, path:string) => {
        const fs = require('fs');
        return fs.writeFile(path, JSON.stringify(json), (err) => {
            if (err) throw err;
            return
        });
    },
    writeJSONSync: (json, path:string) => {
        const fs = require('fs');
        return new Promise((resolve, reject) => {
            fs.writeFile(path, JSON.stringify(json, null, 4), (err) => {
                if (err) reject(err);
                resolve(true);
            });
        })
    }
}

const writeLinetoFile = (str:string, path:string) => {
    const fs = require('fs');
    return new Promise((resolve, reject) => {
        fs.writeFile(path, str, (err) => {
            if (err) reject(err);
            resolve('ok');
        });
    })
}

const extractRepoURLDetails = (url:string) => {
    const split = url.split('/');
    let index = split.indexOf('github.com') == -1 ? split.indexOf('www.github.com') : split.indexOf('github.com')
    let repo = split[index+2]
    if(repo.slice(-4) == '.git'){
        repo = repo.slice(0, repo.length - 4)
    }
    return {PluginAuthor:split[index+1], PluginRepo: repo}
}

// these values end up in file paths, branch names and shell commands
const isValidName = (name:string, allowSlash:boolean = false) => {
    const pattern = allowSlash ? /^[A-Za-z0-9._\/-]+$/ : /^[A-Za-z0-9._-]+$/;
    return typeof name === 'string' && pattern.test(name) && !name.split('/').some(x => x === '' || x === '.' || x === '..');
}


const prepend = (text:string, file:string) => {
    const fs = require('fs');
    const data = fs.readFileSync(file)
    const fd = fs.openSync(file, 'w+')
    const buf = new Buffer(text)
    return new Promise((resolve, reject) => {
        fs.writeSync(fd, buf, 0, buf.length, 0);
        fs.write(fd, data, 0, data.length, buf.length, (err)=>{
            if (err) reject(err);
            fs.close(fd);
            resolve('ok');
        })
    })
}

const unzip = () => {
    const fs = require('fs');
    const unzipper = require('unzipper');
    // a leftover plugin.json would pass the manifest check of the next release
    fs.rmSync('unzipped', {recursive: true, force: true});
    return new Promise((resolve, reject)=>{
        fs.createReadStream('asset.zip').pipe(unzipper.Extract({ path: 'unzipped/' }))
        .on('error', (err) => reject(err))
        .on('close', () => resolve(true));
    })

}

const getStatus = (status:boolean) => {
    return status? "OK" : "NOT OK"
}

const lowerCaseKeys = (plugin_manifest) => {
    const plugin_manifest_keys = Object.keys(plugin_manifest).map(x=> [x, x.toLowerCase()]);
    const plugin_manifest_new = {}
    plugin_manifest_keys.forEach( key => {plugin_manifest_new[key[1]] = plugin_manifest[key[0]]})
    return plugin_manifest_new
}

const getFrontmatterObject = (key:string, plugin_md:string) => {
    const fm_val = (plugin_md.split('\n').find( x => x.includes(key)) || "").replace(`${key}:`, "").trim();
    return fm_val == "" ? undefined : fm_val;
}

const updateVersion = async (release_type:string = 'patch', file:string = 'package.json') => {
    process.argv.forEach(x=>console.log(x))
    const ver_block = { major : 0, minor : 1, patch : 2 };
    const package_json = await readFile.JSON('package.json');
    const ver_list = (package_json['version']||[]).split('.');
    ver_list[ver_block[release_type]] = parseInt(ver_list[ver_block[release_type]]) + 1;
    package_json['version'] =  ver_list.join('.');

    return await writeFile.writeJSONSync(package_json, file);
}

const getFileSizeKiB = async (file:string) => {
	const fs = require('fs');
	const stat = await fs.promises.stat(file)
	return stat.size/1024;
}

module.exports = {
    insertLineToStr,
    git,
    isUserCollaborator,
    isUserOrgMember,
    downloadFile,
    getPluginAsset,
    checkFile,
    fetchURL,
    exitProcess,
    readFile,
    writeFile,
    updateVersion,
    writeLinetoFile,
    prepend,
    unzip,
    isFirstCharNum,
    getStatus,
    getFrontmatterObject,
    lowerCaseKeys,
    extractRepoURLDetails,
    isValidName,
    getFileSizeKiB
}