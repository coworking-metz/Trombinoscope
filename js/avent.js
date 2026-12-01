// Le tirage est fait côté WordPress (cron `cron_avent_tirage`, voir mu-plugins/plugins/avent-tirage.php).
// Ici on se contente d'afficher le gagnant du jour s'il existe.
document.addEventListener('DOMContentLoaded', async () => {
    if (!avent) return;

    const date = getCurrentDate();

    if (!estDansPlageDeDates(avent.debut_avent, avent.fin_avent, date))
        return console.log(`Calendrier de l'avent inactif à cette date`);

    const tirage = await getTirageJour();
    console.log('Tirage du jour ' + date, tirage);

    if (!tirage) return console.log(`Pas encore de tirage pour le ${date}`);

    const gagnant = document.querySelector('.user[data-id="' + tirage + '"]');
    if (!gagnant) return console.log('Le gagnant n\'est plus présent au coworking');

    gagnant.dataset.gagnant = true;
    bravo(gagnant);

    function bravo(user) {
        const cloneUser = user.cloneNode(true);
        cloneUser.classList.add('bravo');
        document.querySelector('.users').append(cloneUser);
        setTimeout(() => {
            cloneUser.classList.add('display');
            setTimeout(() => {
                cloneUser.classList.add('end');
                setTimeout(() => {
                    cloneUser.remove();
                }, 1000);
            }, 5000);
        });
    }

    async function getTirageJour() {
        return await fetch(WP_API_URL + '/trombi/avent/tirage?date_tirage=' + date).then(response => response.json());
    }

    function estDansPlageDeDates(debut, fin, date) {
        return date >= debut && date <= fin;
    }
});
