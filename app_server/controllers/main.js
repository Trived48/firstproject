/* GET homepage */
const index = (req, res) => {
    res.render('index', { title: 'myproject' });
};

module.exports = {
    index
};
