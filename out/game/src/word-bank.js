// The game's own small dictionary: common words, no downloads and no network.
// Every entry is lowercase and at least three letters, so the hook rule and the
// echo scoring can be checked entirely inside the browser.
export const WORDS = `
animal tiger rabbit otter beaver monkey zebra camel whale shark eagle raven
deer moose bear wolf fox cat dog horse mouse snake turtle frog toad goose duck
ant bee wasp moth crab lobster seal lion lynx puma koala sloth panda lemur yak
ram ewe pig boar cow calf bull colt foal cub pup kitten chick robin sparrow
finch heron stork owl crow bat mole newt slug snail worm bug fly
table chair lamp door window roof wall floor desk shelf book pen pencil paper
cup mug bowl plate spoon fork knife pot pan kettle clock watch phone camera
radio drum bell horn piano violin flute guitar brush paint canvas rope knot
nail hammer screw bolt gear wheel axle chain bag box crate barrel bucket
basket lantern candle torch match brick stone wood metal glass plastic cloth
silk cotton wool thread needle pin button zipper pocket sleeve collar boot
shoe sock hat coat scarf glove ring bracelet necklace umbrella key lock map
flag card coin stamp
run walk jump swim fly drive ride climb crawl dig plant grow water wash clean
sweep cook bake fry grill chop slice mix stir pour fill empty carry lift drop
throw catch kick hit push pull drag roll spin turn twist bend break fix build
make create draw write read speak talk listen hear see look watch think know
learn teach find lose keep hold give take get send buy sell pay earn save spend
count measure weigh cut join connect divide multiply add subtract
fast slow big small tall short long wide narrow thick thin heavy light hot
cold warm cool dry wet dirty bright dark soft hard rough smooth sharp blunt
sweet sour salty bitter fresh stale young old new ancient brave calm bold
quiet loud silly clever wise funny strange weird odd rare common cheap rich
poor strong weak healthy sick happy sad angry glad sorry proud shy kind mean
gentle fierce wild tame
park garden forest woods field meadow hill mountain valley river lake sea
ocean beach shore island cave cliff desert jungle swamp marsh town city
village street road path bridge tunnel house home room hall kitchen bedroom
office school library museum market shop store bank hospital church temple
castle tower farm barn stable garage attic basement
apple banana orange grape lemon lime peach pear plum berry cherry mango melon
bread butter cheese egg milk rice pasta noodle soup salad meat beef pork fish
chicken turkey salt sugar pepper honey jam jelly cake pie cookie candy
chocolate coffee tea juice water soda
time day night morning evening week month year hour minute second calendar
spring summer autumn winter rain snow wind storm cloud sun moon star sky earth
fire ice steam smoke ash dust mud sand rock wave foam bubble echo mirror
shadow color red blue green yellow black white brown gray pink purple gold
silver iron copper zinc yarn yacht yolk yoga yell
`.trim().split(/\s+/);

export const WORD_SET = new Set(WORDS);
