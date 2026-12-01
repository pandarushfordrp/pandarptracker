/***** INITIALIZATION *****/
function toggleTheme() {
    if(localStorage.getItem('theme') === 'dark') {
        localStorage.setItem('theme', 'light');
        setTheme();
    } else {
        localStorage.setItem('theme', 'dark');
        setTheme();
    }
}
function setTheme() {
    if(localStorage.getItem('theme') !== null) {
        switch(localStorage.getItem('theme')) {
            case 'light':
                document.querySelector('body').classList.remove('theme--dark');
                document.querySelector('body').classList.add('theme--light');
                break;
            case 'dark':
            default:
                document.querySelector('body').classList.add('theme--dark');
                document.querySelector('body').classList.remove('theme--light');
                break;
        }
    } else {
        document.querySelector('body').classList.add('theme--dark');
        document.querySelector('body').classList.remove('theme--light');
        localStorage.setItem('theme', 'dark');
    }
}
function initMenus() {
    fetch(fetchURL('Sites'))
    .then((response) => response.json())
    .then((data) => {
        storedSites = [...data];

        data.sort((a, b) => {
            if(!a.Close && b.Close) {
                return -1;
            } else if (!b.Close && a.Close) {
                return 1;
            } else if(a.Site < b.Site) {
                return -1;
            } else if (a.Site > b.Site) {
                return 1;
            } else {
                return 0;
            }
        });

        data.forEach((site, i) => {
            let prefix = `..`;
            if (document.querySelector('body').classList.contains('index')) {
                prefix = '.';
            }
            if(i === 0) {
                document.querySelector('.subnav[data-menu="sites"] .subnav--inner')
                    .insertAdjacentHTML('beforeend', `<strong>${site.Status}</strong><a href="${site.URL}" target="_blank" class="${site.Status}">${site.Site}</a>`);
                document.querySelector('.subnav[data-menu="characters"] .subnav--inner')
                    .insertAdjacentHTML('beforeend', `<strong>${site.Status}</strong><a href="${prefix}/characters/${site.ID}.html" class="${site.Status}">${site.Site}</a>`);
                document.querySelector('.subnav[data-menu="threads"] .subnav--inner')
                    .insertAdjacentHTML('beforeend', `<strong>${site.Status}</strong><a href="${prefix}/threads/${site.ID}.html" class="${site.Status}">${site.Site}</a>`);
                document.querySelector('.subnav[data-menu="stats"] .subnav--inner')
                    .insertAdjacentHTML('beforeend', `<strong>${site.Status}</strong><a href="${prefix}/stats/${site.ID}.html" class="${site.Status}">${site.Site}</a>`);
                document.querySelector('.subnav[data-menu="writing"] .subnav--inner')
                    .insertAdjacentHTML('beforeend', `<strong>${site.Status}</strong><a href="${prefix}/writing/${site.ID}.html" class="${site.Status}">${site.Site}</a>`);
            } else if(site.Status !== data[i - 1].Status) {
                document.querySelector('.subnav[data-menu="sites"] .subnav--inner')
                    .insertAdjacentHTML('beforeend', `<strong>${site.Status}</strong><a href="${site.URL}" target="_blank" class="${site.Status}">${site.Site}</a>`);
                document.querySelector('.subnav[data-menu="characters"] .subnav--inner')
                    .insertAdjacentHTML('beforeend', `<strong>${site.Status}</strong><a href="${prefix}/characters/${site.ID}.html" class="${site.Status}">${site.Site}</a>`);
                document.querySelector('.subnav[data-menu="threads"] .subnav--inner')
                    .insertAdjacentHTML('beforeend', `<strong>${site.Status}</strong><a href="${prefix}/threads/${site.ID}.html" class="${site.Status}">${site.Site}</a>`);
                document.querySelector('.subnav[data-menu="stats"] .subnav--inner')
                    .insertAdjacentHTML('beforeend', `<strong>${site.Status}</strong><a href="${prefix}/stats/${site.ID}.html" class="${site.Status}">${site.Site}</a>`);
                document.querySelector('.subnav[data-menu="writing"] .subnav--inner')
                    .insertAdjacentHTML('beforeend', `<strong>${site.Status}</strong><a href="${prefix}/writing/${site.ID}.html" class="${site.Status}">${site.Site}</a>`);
            } else {
                document.querySelector('.subnav[data-menu="sites"] .subnav--inner')
                    .insertAdjacentHTML('beforeend', `<a href="${site.URL}" target="_blank" class="${site.Status}">${site.Site}</a>`);
                document.querySelector('.subnav[data-menu="characters"] .subnav--inner')
                    .insertAdjacentHTML('beforeend', `<a href="${prefix}/characters/${site.ID}.html" class="${site.Status}">${site.Site}</a>`);
                document.querySelector('.subnav[data-menu="threads"] .subnav--inner')
                    .insertAdjacentHTML('beforeend', `<a href="${prefix}/threads/${site.ID}.html" class="${site.Status}">${site.Site}</a>`);
                document.querySelector('.subnav[data-menu="stats"] .subnav--inner')
                    .insertAdjacentHTML('beforeend', `<a href="${prefix}/stats/${site.ID}.html" class="${site.Status}">${site.Site}</a>`);
                document.querySelector('.subnav[data-menu="writing"] .subnav--inner')
                    .insertAdjacentHTML('beforeend', `<a href="${prefix}/writing/${site.ID}.html" class="${site.Status}">${site.Site}</a>`);
            }
        });
    }).then(() => {
        //add partner form ONLY needs this so run this in that instance instead of in-situ
        if(document.querySelector('[data-form="add-partner"]')) {
            initSiteSelects();
            document.querySelector('#loading').remove();
        }
        //same for add tag form
        if(document.querySelector('[data-form="add-tags"]')) {
            document.querySelectorAll('.accordion.sites').forEach(el => {
                initTagSites(el, storedSites);
                initAccordion();
            });
            document.querySelector('#loading').remove();
        }
        //and edit tag form
        if(document.querySelector('[data-form="edit-tags"]')) {
            document.querySelectorAll('.accordion.sites').forEach(el => {
                initTagSites(el, storedSites);
                initAccordion();
            });
            document.querySelector('#loading').remove();
        }
        if(document.querySelector('body.index')) {
            initIndex([...storedSites]);
        }
    });
}
function initAccordion(target = '.accordion') {
    document.querySelectorAll(target).forEach(accordion => {
        let triggers = accordion.querySelectorAll(':scope > .accordion--trigger');
        let contents = accordion.querySelectorAll(':scope > .accordion--content');
        if(window.innerWidth <= 480) {
            triggers.forEach(trigger => trigger.classList.remove('is-active'));
            contents.forEach(trigger => trigger.classList.remove('is-active'));
        }
        triggers.forEach(trigger => {
            trigger.addEventListener('click', e => {
                let alreadyOpen = false;
                if(e.currentTarget.classList.contains('is-active')) {
                    alreadyOpen = true;
                }
                triggers.forEach(trigger => trigger.classList.remove('is-active'));
                contents.forEach(trigger => trigger.classList.remove('is-active'));
                if(alreadyOpen) {
                    e.currentTarget.classList.remove('is-active');
                    e.currentTarget.nextElementSibling.classList.remove('is-active');
                    alreadyOpen = false;
                } else {
                    e.currentTarget.classList.add('is-active');
                    e.currentTarget.nextElementSibling.classList.add('is-active');
                }
            });
        })
    })
}
function initIndex(sites) {

    sites.sort((a, b) => {
        if(!a.Close && b.Close) return -1;
        else if(a.Close && !b.Close) return 1;
        else if(a.Site < b.Site) return -1;
        else if(a.Site > b.Site) return 1;
        else return 0;
    });
    console.log(sites);
    fetch(fetchURL('Characters'))
    .then((response) => response.json())
    .then((characterData) => {
        storedCharacters = [...characterData];

        fetch(fetchURL('Threads'))
        .then((response) => response.json())
        .then((threadData) => {
            storedThreads = [...threadData];

            fetch(fetchURL('Writing'))
            .then((response) => response.json())
            .then((recordData) => {
                storedRecords = [...recordData];


                let html = ``;
                sites.forEach((site, i) => {
                    let siteCharacters = storedCharacters.filter(item => item.Sites.includes(site.Site));
                    let siteThreads = storedThreads.filter(item => item.Site === site.Site);
                    let siteRecords = storedRecords.filter(item => item.Site === site.Site);
                    
                    if(i === 0) {
                        html += `<h2 class="h2">Active</h2><div class="grid">`;
                    } else if(!sites[i - 1].Close && site.Close) {
                        html += `</div><h2 class="h2">Inactive</h2><div class="grid">`;
                    }
                    html += formatSiteBlock(site, siteCharacters, siteThreads, siteRecords);
                    if(sites.length - 1 === i) {
                        html += `</div>`;
                    }
                });
                document.querySelector('main').innerHTML = html;
            });
        });
    });
}
function formatSiteBlock(site, characters, threads, records) {
    return `<div class="site">
        <div class="site--stats">
            <div class="site--stat"><a href="./characters/${site.ID}.html">Characters</a></div>
            <div class="site--stat"><a href="./threads/${site.ID}.html">Threads</a></div>
            <div class="site--stat"><a href="./stats/${site.ID}.html">Stats</a></div>
            <div class="site--stat"><a href="./writing/${site.ID}.html">Records</a></div>
        </div>
        <div class="site--title">
            <a href="${site.URL}">${capitalize(site.Site, [' ', '-'])}</a>
            ${site.Tagline ? `<p>${site.Tagline}</p>` : ''}
        </div>
        <div class="site--stats">
            <div class="site--stat"><b>${characters.length}</b> Characters</div>
            <div class="site--stat"><b>${threads.length}</b> Threads</div>
            <div class="site--stat"><b>${records.length}</b> Recorded Posts</div>
            ${site.Close ? `<div class="site--stat">Open from ${site.Open} to ${site.Close}</div>` : `<div class="site--stat">Opened ${site.Open}</div>`}
            
        </div>
    </div>`;
}

/***** FORM INITS *****/
function initSiteSelects() {
    document.querySelectorAll('select#site').forEach(el => {
        let sites = [...storedSites];
    
        sites.sort((a, b) => {
            if(!a.Close && b.Close) {
                return -1;
            } else if (a.Close && !b.Close) {
                return 1;
            } else if(a.Site < b.Site) {
                return -1;
            } else if (a.Site > b.Site) {
                return 1;
            } else {
                return 0;
            }
        });
    
        let html = ``;
        sites.forEach((site, i) => {
            if(i === 0) {
                html += `<optgroup label="Active">`;
                html += `<option value="${site.ID}">${capitalize(site.Site, [' ', '-'])}</option>`;
            } else if (!sites[i - 1].Close && site.Close) {
                html += `</optgroup>`;
                html += `<optgroup label="Inactive">`;
                html += `<option value="${site.ID}">${capitalize(site.Site, [' ', '-'])}</option>`;
            } else {
                html += `<option value="${site.ID}">${capitalize(site.Site, [' ', '-'])}</option>`;
            }
            if(sites.length - 1 === i) {
                html += `</optgroup>`;
            }
        });
        el.insertAdjacentHTML('beforeend', html);
    });
}
function initPartnerSelect(el, data, type = 'initial', siteField = '#site', hasNPC = false) {
    let site = el.closest('form').querySelector(siteField).options[el.closest('form').querySelector(siteField).selectedIndex].innerText.trim().toLowerCase();
    let partners = data.filter(item => item.Site === site && item.Status !== 'inactive');

    partners.sort((a, b) => {
        if(a.Writer < b.Writer) {
            return -1;
        } else if(a.Writer > b.Writer) {
            return 1;
        } else {
            return 0;
        }
    });
    
    el.closest('form').querySelectorAll('select#partner').forEach(select => {
        if(el.closest('form').dataset.form !== 'edit-partner') {
            if(hasNPC) {
                select.addEventListener('change', e => {
                    let target = e.currentTarget;
                    let unselected = select.closest('.row').querySelector('.ifUnselected');
                    let played = select.closest('.row').querySelector('.ifPlayed');
                    let npc = select.closest('.row').querySelector('.ifNPC');
                    if(target.options[target.selectedIndex].value === '') {
                        unselected && unselected.classList.remove('hidden');
                        played && played.classList.add('hidden');
                        npc && npc.classList.add('hidden');
                    } else if(target.options[target.selectedIndex].value === 'npc') {
                        played && played.classList.add('hidden');
                        npc && npc.classList.remove('hidden');
                        unselected && unselected.classList.add('hidden');
                    } else {
                        initShipSelect(e.currentTarget, siteField, data);
                        played && played.classList.remove('hidden');
                        npc && npc.classList.add('hidden');
                        unselected && unselected.classList.add('hidden');
                    }
                });
            } else {
                if(select.closest('.row').querySelector('.ifPlayed')) {
                    select.closest('.row').querySelector('.ifPlayed').classList.remove('hidden');
                }
                select.addEventListener('change', e => {
                    initShipSelect(e.currentTarget, siteField, data);
                });
            }
        }
        if(select.options.length < 2 || type === 'refresh') {
            if(el.closest('form').dataset.form !== 'edit-partner') {
                select.closest('.row').querySelector('#character').innerHTML = `<option value="">(select)</option>${hasNPC ? `<option value="npc">NPC</option>` : ``}`;
            }
            let html = `<option value="">(select)</option>`;
            if(hasNPC) {
                html += `<option value="npc">NPC</option>`;
            }
            partners.forEach(partner => {
                html += `<option value="${partner.WriterID}">${capitalize(partner.Writer)}</option>`;
            });
            select.innerHTML = html;
        }
    });
}
function initShipSelect(e, siteField, data) {
    let html = `<option value="">(select)</option>`;
    let site = e.closest('form').querySelector(siteField).options[e.closest('form').querySelector(siteField).selectedIndex].innerText.trim().toLowerCase();
    let partnerId = e.options[e.selectedIndex].value;
    let filteredData = data.filter(el => el.Site === site && el.WriterID === partnerId);
    let characterList = filteredData.length > 0 ? JSON.parse(filteredData[0].Characters) : [{name: 'NPC', id: '0'}];
    let characterSelects = e.closest('.row').querySelectorAll('#character');

    characterList.sort((a, b) => {
        if(a.name < b.name) {
            return -1;
        } else if(a.name > b.name) {
            return 1;
        } else {
            return 0;
        }
    });

    characterList.forEach(character => {
        html += `<option value="${character.id}">${capitalize(character.name)}</option>`;
    });
    characterSelects.forEach(select => {
        select.innerHTML = html;
    });
}
function initTags(el, site, data) {
    let activeTags = data.filter(item => JSON.parse(item.Sites).includes(site) || JSON.parse(item.Sites.includes('all')));
    let html = ``;

    activeTags.forEach(tag => {
        html += `<div class="accordion--trigger">${tag.Tag}</div>
            <div class="accordion--content">
                <div class="multiselect">
                    ${JSON.parse(tag.Set).map(item => {
                        return `<label>
                            <span><input type="${tag.Type === 'single' ? 'radio' : 'checkbox'}" class="tag" name="${tag.Tag.replace(' ', '')}" value="${item}" /></span>
                            <b>${capitalize(item)}</b>
                        </label>`;
                    }).join('')}
                </div>
            </div>`;
    });
    html += `<div class="accordion--trigger">Status</div>
        <div class="accordion--content">
            <div class="multiselect">
                <label>
                    <span><input type="checkbox" class="tag" name="status" value="active" /></span>
                    <b>Active</b>
                </label>
            </div>
        </div>`;

    el.querySelector('.clip-tags').innerHTML = html;
    initAccordion('.accordion .clip-tags');
}
function initTagSites(el, data) {
    data.sort((a, b) => {
        if(a.Site < b.Site) {
            return -1;
        } else if (a.Site > b.Site) {
            return 1;
        } else {
            return 0;
        }
    });

    el.querySelector('.multiselect').insertAdjacentHTML('beforeend', `<label>
            <span><input type="checkbox" name="site" value="all" /></span>
            <b>All</b>
        </label>`);

    data.forEach(site => {
        el.querySelector('.multiselect').insertAdjacentHTML('beforeend', `<label>
                <span><input type="checkbox" name="site" value="${site.Site}" /></span>
                <b>${site.Site}</b>
            </label>`);
    });
}
function initCharacterSelect(el, data) {
    data.sort((a, b) => {
        if(a.Character < b.Character) {
            return -1;
        } else if (a.Character > b.Character) {
            return 1;
        } else {
            return 0;
        }
    });

    let selectedSite = el.closest('form').querySelector('#site');
    let html = `<option value="">(select)</option>`;
    data.forEach(character => {
        JSON.parse(character.Sites).forEach(site => {
            if(site.site === selectedSite.options[selectedSite.selectedIndex].innerText.trim().toLowerCase()) {
                html += `<option value="${site.id}">${capitalize(character.Character)}</option>`;
            }
        })
    });
    el.closest('form').querySelector('#character').innerHTML = html;
}
function initThreadSelect(el, data) {
    data.sort((a, b) => {
        if(a.Title < b.Title) {
            return -1;
        } else if (a.Title > b.Title) {
            return 1;
        } else {
            return 0;
        }
    });
    let selectedSite = el.closest('form').querySelector('#site').options[el.closest('form').querySelector('#site').selectedIndex].value;
    let selectedCharacter = el.closest('form').querySelector('#character') ? el.closest('form').querySelector('#character').options[el.closest('form').querySelector('#character').selectedIndex].value : null;
    let threads = [];

    if(selectedCharacter) {
        threads = [...data.map(item => ({
            ...item,
            Character: JSON.parse(item.Character)
        }))].filter(item => parseInt(item.Character.id) === parseInt(selectedCharacter) && item.SiteID === selectedSite);
    } else {
        threads = [...data].filter(item => item.SiteID === selectedSite);
    }

    let html = `<option value="">(select)</option>`;
    if(selectedCharacter) {
        threads.sort((a, b) => {
            if((a.Status !== 'complete' && a.Status !== 'archived') && (b.Status === 'complete' || b.Status === 'archived')) {
                return -1;
            } else if ((b.Status !== 'complete' && b.Status !== 'archived') && (a.Status === 'complete' || a.Status === 'archived')) {
                return 1;
            } else if(a.Title < b.Title) {
                return -1;
            } else if(a.Title > b.Title) {
                return 1;
            } else {
                return 0;
            }
        });
        threads.forEach((thread, i) => {
            if(i === 0) {
                html += `<optgroup label="${thread.Status !== 'complete' && thread.Status !== 'archived' ? 'Active' : 'Inactive'}">`;
                html += `<option value="${thread.ThreadID}">${capitalize(thread.Title, [' ', '-'])}</option>`;
            } else if(threads[i - 1].Status !== 'complete' && threads[i - 1].Status !== 'archived' && (thread.Status === 'complete' || thread.Status === 'archived')) {
                html += `</optgroup>`;
                html += `<optgroup label="${thread.Status !== 'complete' && thread.Status !== 'archived' ? 'Active' : 'Inactive'}">`;
                html += `<option value="${thread.ThreadID}">${capitalize(thread.Title, [' ', '-', '.'])}</option>`;
            } else {
                html += `<option value="${thread.ThreadID}">${capitalize(thread.Title, [' ', '-', '.'])}</option>`;
            }
            if(threads.length - 1 === i) {
                html += `</optgroup>`;
            }
        });
    } else {
        threads.sort((a, b) => {
            if(JSON.parse(a.Character).name < JSON.parse(b.Character).name) {
                return -1;
            } else if(JSON.parse(a.Character).name > JSON.parse(b.Character).name) {
                return 1;
            } else if((a.Status !== 'complete' && a.Status !== 'archived') && (b.Status === 'complete' || b.Status === 'archived')) {
                return -1;
            } else if ((b.Status !== 'complete' && b.Status !== 'archived') && (a.Status === 'complete' || a.Status === 'archived')) {
                return 1;
            } else if(a.Title < b.Title) {
                return -1;
            } else if(a.Title > b.Title) {
                return 1;
            } else {
                return 0;
            }
        });
        threads.forEach((thread, i) => {
            if(i === 0) {
                html += `<optgroup label="${capitalize(JSON.parse(thread.Character).name)}">`;
                html += `<option value="${thread.ThreadID}">${capitalize(thread.Title, [' ', '-'])}</option>`;
            } else if(JSON.parse(threads[i - 1].Character).name !== JSON.parse(thread.Character).name) {
                html += `</optgroup>`;
                html += `<optgroup label="${capitalize(JSON.parse(thread.Character).name)}">`;
                html += `<option value="${thread.ThreadID}">${capitalize(thread.Title, [' ', '-', '.'])}</option>`;
            } else {
                html += `<option value="${thread.ThreadID}">${capitalize(thread.Title, [' ', '-', '.'])}</option>`;
            }
            if(threads.length - 1 === i) {
                html += `</optgroup>`;
            }
        });
    }

    if(el.closest('form').querySelector('#thread-auto')) {
        el.closest('form').querySelector('#thread-auto').innerHTML = html;
    } else {
        el.innerHTML = html;
    }
}
function initTagSelect(el, data) {
    data.sort((a, b) => {
        if(a.Tag < b.Tag) {
            return -1;
        } else if (a.Tag > b.Tag) {
            return 1;
        } else {
            return 0;
        }
    });

    data.forEach(tag => {
        el.insertAdjacentHTML('beforeend', `<option value="${tag.Tag}" data-sites="${JSON.parse(tag.Sites).join(', ')}">${capitalize(tag.Tag, [' ', '-'])} - ${capitalize(JSON.parse(tag.Sites).join(', '), [' ', '-'])}</option>`);
    });
}
function adjustTagSites(el) {
    let existing = el.options[el.selectedIndex].dataset.sites.split(', ');
    console.log(existing);
    el.closest('form').querySelectorAll(`.sites .multiselect label`).forEach(label => label.classList.remove('hidden'));
    existing.forEach(site => {
        if(el.closest('form').querySelector(`input[value="${site}"]`)) {
            el.closest('form').querySelector(`input[value="${site}"]`).closest('label').classList.add('hidden');
        }
    });
}
function initEditCharacterSelect(el, data) {
    data.sort((a, b) => {
        if(a.Character < b.Character) {
            return -1;
        } else if (a.Character > b.Character) {
            return 1;
        } else {
            return 0;
        }
    });

    data.forEach(character => {
        el.insertAdjacentHTML('beforeend', `<option value="${character.Character}">${capitalize(character.Character)}</option>`)
    });
}
function initChangeBasics(el, data) {
    let character = el.closest('form').querySelector('#character');
    let site = el.closest('form').querySelector('#characterSite');
    let existing = data.filter(item => item.Character === character.options[character.selectedIndex].value.trim().toLowerCase())[0];

    if(existing.Basics) {
        let basics = JSON.parse(existing.Basics).filter(item => item.site === site.options[site.selectedIndex].innerText.trim().toLowerCase());
        if(basics[0]) {
            el.closest('form').querySelector('#gender').setAttribute('placeholder', basics[0].basics.gender);
            el.closest('form').querySelector('#pronouns').setAttribute('placeholder', basics[0].basics.pronouns);
            el.closest('form').querySelector('#ageValue').setAttribute('placeholder', basics[0].basics.age);
            el.closest('form').querySelector('#face').setAttribute('placeholder', basics[0].basics.face);
            el.closest('form').querySelector('#image').setAttribute('placeholder', basics[0].basics.image);
            el.closest('form').querySelector('.imagePreview img').setAttribute('src', basics[0].basics.image);
        }
    }
}
function initAutoPopulate(el) {
    //remove links
    let form = el.closest('form');
    let characterExists = form.querySelector('#character').options[form.querySelector('#character').selectedIndex].value !== '';
    let siteExists = form.querySelector('#characterSite').options[form.querySelector('#characterSite').selectedIndex].value !== '';
    if(characterExists) {
        if((siteExists && el.value !== 'removeLinks') || (!siteExists && el.value === 'removeLinks')) {
            switch(el.value) {
                case 'removeLinks':
                    initRemoveLinks(el, storedCharacters);
                    if(!siteExists) {
                        form.querySelectorAll('.clip-multi-warning').forEach(item => item.innerHTML = `<p>Please select both a character and a site.</p>`);
                    }
                    break;
                case 'removeShip':
                    initRemoveShips(el, storedCharacters);
                    break;
                case 'changeShip':
                    initChangeShips(el, storedCharacters);
                    break;
                case 'removeTags':
                    initRemoveTags(el, storedCharacters);
                    break;
                case 'changeBasics':
                    initChangeBasics(el, storedCharacters);
                    break;
                default:
                    break;
            }
        } else {
            form.querySelectorAll('.clip-multi-warning').forEach(item => item.innerHTML = `<p>Please select both a character and a site.</p>`);
        }
    } else {
        form.querySelectorAll('.clip-character-warning').forEach(item => item.innerHTML = `<p>Please select a character.</p>`);
        form.querySelectorAll('.clip-multi-warning').forEach(item => item.innerHTML = `<p>Please select both a character and a site.</p>`);
    }
}
function initRemoveLinks(el, data) {
    let character = el.closest('form').querySelector('#character');
    let existing = data.filter(item => item.Character === character.options[character.selectedIndex].value.trim().toLowerCase())[0];
    let links = JSON.parse(existing.Links);
    let html = `<div class="multiselect">`;
    links.forEach(link => {
        html += `<label>
            <span><input type="checkbox" class="removeLink" value="${link.url}" /></span>
            <b>${link.title}</b>
        </label>`;
    });
    html += `</div>`;

    el.closest('form').querySelector('.clip-remove-links').innerHTML = html;
}
function initRemoveShips(el, data) {
    let character = el.closest('form').querySelector('#character');
    let site = el.closest('form').querySelector('#characterSite');
    let existing = data.filter(item => item.Character === character.options[character.selectedIndex].value.trim().toLowerCase())[0];
    let ships = JSON.parse(existing.Ships).filter(item => item.site === site.options[site.selectedIndex].innerText.trim().toLowerCase())[0].characters;
    let html = `<div class="multiselect">`;
    ships.forEach(ship => {
        html += `<label>
            <span><input type="checkbox" class="removeShip" value="${ship.character}" data-writer="${ship.writer}" data-ship="${ship.relationship}" /></span>
            <b>${ship.character}, played by ${ship.writer} (${ship.relationship})</b>
        </label>`;
    });
    html += `</div>`;

    el.closest('form').querySelector('.clip-remove-ships').innerHTML = html;
}
function initChangeShips(el, data) {
    let character = el.closest('form').querySelector('#character');
    let site = el.closest('form').querySelector('#characterSite');
    let existing = data.filter(item => item.Character === character.options[character.selectedIndex].value.trim().toLowerCase())[0];
    let ships = JSON.parse(existing.Ships).filter(item => item.site === site.options[site.selectedIndex].innerText.trim().toLowerCase())[0].characters;
    let html = ``;
    ships.forEach(ship => {
        html += formatShipChangesRow(ship);
    });

    el.closest('form').querySelector('.clip-change-ships').innerHTML = html;
}
function initRemoveTags(el, data) {
    let character = el.closest('form').querySelector('#character');
    let site = el.closest('form').querySelector('#characterSite');
    let existing = data.filter(item => item.Character === character.options[character.selectedIndex].value.trim().toLowerCase())[0];
    let tags = JSON.parse(existing.Tags).filter(item => item.site === site.options[site.selectedIndex].innerText.trim().toLowerCase())[0].tags;

    let html = `<div class="remove-tags">`;
    for(set in tags) {
        html += `<div class="accordion--trigger">${tags[set].type}</div>
            <div class="accordion--content">
                <div class="multiselect">
                    ${tags[set].tags.map(item => {
                        return `<label>
                            <span><input type="checkbox" class="tag removeTag" name="removeTag" value="${item}" data-type="${tags[set].type}" /></span>
                            <b>${item}</b>
                        </label>`;
                    }).join('')}
                </div>
            </div>`;
    }
    html += `</div>`;

    el.closest('form').querySelector('.clip-remove-tags').innerHTML = html;
    initAccordion('.accordion .remove-tags');
}
function initCharacterSites(character) {
    let existing = storedCharacters.filter(item => item.Character === character.options[character.selectedIndex].value.trim().toLowerCase())[0];
    let sites = JSON.parse(existing.Sites);
    let html = `<option value="">(select)</option>`;

    sites.sort((a, b) => {
        if(a.site < b.site) {
            return -1;
        } else if(a.site > b.site) {
            return 1;
        } else {
            return 0;
        }
    });

    sites.forEach(site => {
        html += `<option value="${site.id}">${capitalize(site.site, [' ', '-'])}`;
    });
    character.closest('form').querySelector('#characterSite').innerHTML = html;
}
function initThreadTags(addTo, existingTags = [], removeTags = false) {
    let html = ``;
    if(existingTags.length > 0) {
        existingTags.forEach(tag => {
            if(removeTags) {
                let displayTags = threadTags.filter(item => item !== tag);
                displayTags.forEach(tag => {
                    html += `<label>
                        <span><input type="checkbox" class="tagAddition" name="tagging" value="${tag}" /></span>
                        <b>${tag}</b>
                    </label>`;
                });
            } else {
                let displayTags = threadTags.filter(item => item === tag);
                displayTags.forEach(tag => {
                    html += `<label>
                        <span><input type="checkbox" class="tagRemoval" name="tagging" value="${tag}" /></span>
                        <b>${tag}</b>
                    </label>`;
                });
            }
        });
    } else {
        threadTags.forEach(tag => {
            html += `<label>
                <span><input type="checkbox" class="threadTag" name="tagging" value="${tag}" /></span>
                <b>${tag}</b>
            </label>`;
        });
    }
    addTo.innerHTML = html;
}

/***** UTILITY *****/
function openSubmenu(e) {
    let menu = e.dataset.menu;
    document.querySelector('.backdrop.vertical').classList.remove('is-active');
    if(e.classList.contains('is-open')) {
        document.querySelectorAll('[data-menu]').forEach(el => el.classList.remove('is-open'));
        document.querySelector('.backdrop.horizontal').classList.remove('is-active');
    } else {
        document.querySelector('.backdrop.horizontal').classList.add('is-active');
        document.querySelectorAll('[data-menu]').forEach(el => el.classList.remove('is-open'));
        document.querySelectorAll(`[data-menu="${menu}"]`).forEach(el => el.classList.add('is-open'));
    }
}
function sendAjax(form, data, successMessage, async = true) {
    $(form).trigger('reset');
    
    $.ajax({
        url: `https://script.google.com/macros/s/${deployID}/exec`,   
        data: data,
        method: "POST",
        type: "POST",
        dataType: "json", 
        async: async,
        success: function () {
            console.log('success');
        },
        error: function (jqXHR, textStatus, errorThrown) {
            console.log('error');
            form.innerHTML = `Whoops! The sheet connection didn't quite work. Please refresh the page and try again! If this persists, please open the console (ctrl + shift + J) and send Lux a screenshot of what's there.`;
        },
        complete: function () {
            form.querySelector('[type="submit"]').innerText = `Submit`;
            
            if(successMessage) {
                form.innerHTML = successMessage;
            }

            window.scrollTo(0, 0);
            
            console.log('complete');
        }
    });
}
function sendAjaxSync(data, form = null, count = null, num = null) {
    $.ajax({
        url: `https://script.google.com/macros/s/${deployID}/exec`,   
        data: data,
        method: "POST",
        type: "POST",
        dataType: "json", 
        async: false,
        success: function () {
            console.log('success');
            if(form && count > 1) {
                form.querySelector('[type="submit"]').innerText = 'Submitting...';
            } else if(form) { 
                if(successMessage) {
                    form.querySelector('[type="submit"]').innerText = 'Submitted';
                    form.innerHTML = successMessage;
                }
            }
        },
        error: function (jqXHR, textStatus, errorThrown) {
            console.log('error');
            console.log(`Whoops! The sheet connection didn't quite work. Please refresh the page and try again! If this persists, please open the console (ctrl + shift + J) and send Lux a screenshot of what's there.`);
            if(form) {
                form.querySelector('[type="submit"]').innerText = 'ERROR!!';
            }
        },
        complete: function () {
            console.log('call complete');
            if(count && num && (count - 1 === num || count === 1)) {
                console.log('all complete');
                setTimeout(() => {
                    if(form) {
                        form.querySelector('[type="submit"]').innerText = `Submit`;
                        form.querySelector('[type="submit"]').removeAttribute('disabled');
                    
                        if(successMessage) {
                            form.innerHTML = successMessage;
                        }
                    }
                }, 100);
            }
        }
    });
}
function fixMc(str) {
    return (""+str).replace(/Mc(.)/g, function(m, m1) {
        return 'Mc' + m1.toUpperCase();
    });
}
function fixMac(str) {
    return (""+str).replace(/Mac(.)/g, function(m, m1) {
        return 'Mac' + m1.toUpperCase();
    });
}
function capitalize(str, separators = [` `, `'`, `-`]) {
    str = str.replaceAll(`\&\#39\;`, `'`);
    separators = separators || [ ' ' ];
    var regex = new RegExp('(^|[' + separators.join('') + '])(\\w)', 'g');
    let first = str.split(' ')[0].replace(regex, function(x) { return x.toUpperCase(); });
    let last = fixMac(fixMc(str.split(' ').slice(1).join(' ').replace(regex, function(x) { return x.toUpperCase(); })));
    return `${first} ${last}`;
}
function capitalizeMultiple(selector) {
    document.querySelectorAll(selector).forEach(character => {
        character.innerText = capitalize(character.innerText);
    });
}
function getMonthName(monthNum) {
    switch(monthNum) {
        case 0:
            return 'january';
            break;
        case 1:
            return 'february';
            break;
        case 2:
            return 'march';
            break;
        case 3:
            return 'april';
            break;
        case 4:
            return 'may';
            break;
        case 5:
            return 'june';
            break;
        case 6:
            return 'july';
            break;
        case 7:
            return 'august';
            break;
        case 8:
            return 'september';
            break;
        case 9:
            return 'october';
            break;
        case 10:
            return 'november';
            break;
        case 11:
            return 'december';
            break;
        default:
            break;
    }
}
function getMonthNum(monthName) {
    let month;

    switch(monthName.toLowerCase().trim()) {
        case 'january':
            month = 1;
            break;
        case 'february':
            month = 2;
            break;
        case 'march':
            month = 3;
            break;
        case 'april':
            month = 4;
            break;
        case 'may':
            month = 5;
            break;
        case 'june':
            month = 6;
            break;
        case 'july':
            month = 7;
            break;
        case 'august':
            month = 8;
            break;
        case 'september':
            month = 9;
            break;
        case 'october':
            month = 10;
            break;
        case 'november':
            month = 11;
            break;
        case 'december':
            month = 12;
            break;
        default:
            month = -1;
            break;
    }

    return month;
}
function fetchURL(sheetName) {
    return `https://opensheet.de-luxe-cornsnakes.workers.dev/${sheetID}/${sheetName}`;
}

/***** FORM UTILITIES *****/
function addRow(e) {
    if(e.closest('.multi-buttons').dataset.rowType === 'links') {
        e.closest('.adjustable').querySelector('.rows').insertAdjacentHTML('beforeend', formatLinksRow());
    } else if(e.closest('.multi-buttons').dataset.rowType === 'ships') {
        e.closest('.adjustable').querySelector('.rows').insertAdjacentHTML('beforeend', formatShipsRow(e));
        initPartnerSelect(e, storedPartners, 'initial', '#site', true);
    } else if(e.closest('.multi-buttons').dataset.rowType === 'tag-options') {
        e.closest('.adjustable').querySelector('.rows').insertAdjacentHTML('beforeend', formatTagOptions());
    } else if(e.closest('.multi-buttons').dataset.rowType === 'characters') {
        e.closest('.adjustable').querySelector('.rows').insertAdjacentHTML('beforeend', formatCharacterRow());
    } else if(e.closest('.multi-buttons').dataset.rowType === 'featuring') {
        e.closest('.adjustable').querySelector('.rows').insertAdjacentHTML('beforeend', formatFeatureRow(e));
        initPartnerSelect(e, storedPartners);
    } else if(e.closest('.multi-buttons').dataset.rowType === 'add-ships') {
        e.closest('.adjustable').querySelector('.rows').insertAdjacentHTML('beforeend', formatShipsRow(e));
        initPartnerSelect(e, storedPartners, 'initial', '#characterSite', true);
    } else if(e.closest('.multi-buttons').dataset.rowType === 'add-info') {
        e.closest('.adjustable').querySelector('.rows').insertAdjacentHTML('beforeend', formatInfoRow(e));
    } else if(e.closest('.multi-buttons').dataset.rowType === 'add-appinfo') {
        e.closest('.adjustable').querySelector('.rows').insertAdjacentHTML('beforeend', formatAppInfoRow(e));
    } else if(e.closest('.multi-buttons').dataset.rowType === 'records') {
        e.closest('.adjustable').querySelector('.rows').insertAdjacentHTML('beforeend', formatRecordsRow(e));
    }
}
function removeRow(e) {
    let rows = e.closest('.adjustable').querySelectorAll('.row');
    rows[rows.length - 1].remove();
}
function formatInfoRow() {
    return `<div class="row extra-info">
        <label>
            <b>Variable Title</b>
            <span><input type="text" class="title" placeholder="Title" required /></span>
        </label>
        <label>
            <b>Variable Content</b>
            <span><input type="text" class="content" placeholder="Content" required /></span>
        </label>
    </div>`;
}
function formatAppInfoRow() {
    return `<div class="row app-info">
        <label class="fullWidth">
            <b>Variable Title</b>
            <span><input type="text" class="title" placeholder="Title" required /></span>
        </label>
        <label class="fullWidth">
            <b>Variable Content</b>
            <span><textarea type="text" class="content" placeholder="Content"></textarea></span>
        </label>
    </div>`;
}
function formatRecordsRow() {
    let formattedDate = `${new Date().getFullYear()}-${String(new Date().getMonth() + 1).padStart(2, '0')}-${new Date().getDate()}`;
    return `<div class="row records-row grid">
        <label>
            <b>Word Count</b>
            <span><input type="number" class="words" min="0" required /></span>
        </label>
        <label>
            <b>Post Date</b>
            <span><input type="date" class="date" value="${formattedDate}" /></span>
        </label>
    </div>`;
}
function formatLinksRow() {
    return `<div class="row links">
        <label>
            <b>Title</b>
            <span><input type="text" id="linkTitle" placeholder="Title" required /></span>
        </label>
        <label>
            <b>URL</b>
            <span><input type="text" id="linkURL" placeholder="URL" required /></span>
        </label>
    </div>`;
}
function formatShipsRow(e) {
    return `<div class="row ships">
        <label>
            <b>Played By</b>
            <span><select required id="partner" required>
                <option value="">(select)</option>
            </select></span>
        </label>
        <label>
            <b>Character</b>
            <i class="ifUnselected">Select a Partner</i>
            <span class="hidden ifPlayed"><select id="character">
                <option value="">(select)</option>
            </select></span>
            <span class="hidden ifNPC"><input type="text" class="npcname" placeholder="NPC Name" /></span>
        </label>
        <label>
            <b>Section</b>
            <span><select required id="section" required>
                ${relationshipSections}
            </select></span>
        </label>
        <label>
            <b>Type</b>
            <span><select required id="type" required>
                ${relationshipOptions}
            </select></span>
        </label>
    </div>`;
}
function formatShipChangesRow(ship) {
    return `<div class="row change-ship" data-writer="${ship.writer}" data-character="${ship.character}" data-section="${ship.section ? ship.section : 'unsorted'}" data-relationship="${ship.relationship}" data-section-id="${ship.sectionID ? ship.sectionID : '100'}">
        <div class="h2">
            ${ship.character}${ship.writer !== 'npc' ? `, Played by ${ship.writer}` : ` (NPC)`} -
            ${ship.section ? `${ship.section} - ` : ''}${ship.relationship}
        </div>
        <div class="grid"><label>
            <b>Section</b>
            <span><select id="section">
                ${relationshipSections}
            </select></span>
        </label>
        <label>
            <b>Type</b>
            <span><select id="type">
                ${relationshipOptions}
            </select></span>
        </label></div>
    </div>`;
}
function formatTagOptions() {
    return `<div class="row tag-options">
        <label>
            <b>Tag</b>
            <span><input type="text" id="tagOptions" placeholder="Tag" required /></span>
        </label>
    </div>`;
}
function formatCharacterRow() {
    return `<div class="row characters">
        <label>
            <b>Name</b>
            <span><input type="text" id="charName" placeholder="Name" required /></span>
        </label>
        <label>
            <b>ID</b>
            <span><input type="text" id="charId" placeholder="00" required /></span>
        </label>
    </div>`;
}
function formatFeatureRow(e) {
    let site = e.closest('form').querySelector('#site').options[e.closest('form').querySelector('#site').selectedIndex].value;

    return `<div class="row features">
        <label>
            <b>Played By</b>
            <span><select required id="partner" required>
                <option value="">(select)</option>
            </select></span>
        </label>
        <label>
            <b>Character</b>
            <span><select required id="character" required>
                <option value="">(select)</option>
            </select></span>
        </label>
    </div>`;
}
function handleTitleChange(currentTitle, site, data) {
    let existing = data.filter(item => item.Title === currentTitle && item.Site === site)[0];
    if(existing) {
        initThreadTags(document.querySelector('[data-form="edit-thread"] .tags.addition .multiselect'), JSON.parse(existing.Tags), true);
        initThreadTags(document.querySelector('[data-form="edit-thread"] .tags.removal .multiselect'), JSON.parse(existing.Tags));
    } else {
        document.querySelector('[data-form="edit-thread"] .tags.addition .multiselect').innerHTML = `<p>This thread/site combination doesn't exist!</p>`;
        document.querySelector('[data-form="edit-thread"] .tags.removal .multiselect').innerHTML = `<p>This thread/site combination doesn't exist!</p>`;
    }
}

/***** FORM SUBMISSIONS *****/
function submitSite(form) {
    let site = form.querySelector('#title').value.trim().toLowerCase();
    let id = form.querySelector('#id').value.trim().toLowerCase();
    let url = form.querySelector('#url').value.trim();
    let directory = form.querySelector('#directory').options[form.querySelector('#directory').selectedIndex].value;
    let tagline = form.querySelector('#tagline').value.trim();
    let open = new Date(form.querySelector('#open').value.trim());
    let close = form.querySelector('#close').value ? new Date(form.querySelector('#close').value.trim()) : null;
    let status = form.querySelector('#active').checked ? 'active' : 'inactive';

    let data = {
        SubmissionType: 'add-site',
        Site: site,
        ID: id,
        URL: url,
        Directory: directory,
        Tagline: tagline,
        Open: `${getMonthName(open.getMonth())} ${open.getDate()}, ${open.getFullYear()}`,
        Close: close ? `${getMonthName(close.getMonth())} ${close.getDate()}, ${close.getFullYear()}` : '',
        Status: status,
    };

    sendAjax(form, data, successMessage);
}
function submitTags(form) {
    let title = form.querySelector('#title').value.trim().toLowerCase();
    let type = form.querySelector('#type').options[form.querySelector('#type').selectedIndex].value;
    let tags = Array.from(form.querySelectorAll('.tag-options input')).map(item => item.value.toLowerCase().trim());
    let sites = Array.from(form.querySelectorAll('[name="site"]:checked')).map(item => item.value.toLowerCase().trim());

    let data = {
        SubmissionType: 'add-tags',
        Tag: title,
        Sites: JSON.stringify(sites),
        Type: type,
        Set: JSON.stringify(tags),
    };

    sendAjax(form, data, successMessage);
}
function submitPartner(form) {
    let site = form.querySelector('#site').options[form.querySelector('#site').selectedIndex].innerText.trim().toLowerCase();
    let id = form.querySelector('#id').value.trim();
    let alias = form.querySelector('#title').value.trim().toLowerCase();
    let characters = form.querySelectorAll('#charName');
    let characterList = [];

    characters.forEach(character => {
        let name = character.value.trim().toLowerCase();
        let id = character.closest('.row').querySelector('#charId').value.trim();
        characterList.push({
            name: name.replaceAll(`'`, `&apos;`),
            id: id,
        });
    });

    let data = {
        SubmissionType: 'add-partner',
        Site: site,
        WriterID: id,
        Writer: al... (113 KB left)
