// Each entry has a question, four answers, index of the answer, and a first hint.
const quizzes={
 vulkanis:['Ein Lavastrom hat außen eine schwarze Kruste. Was kann darunter sein?',['Ein kalter See','Immer nur kalter Stein','Noch glühend heiße Lava','Nur Luft'],2,'Die Oberfläche kühlt zuerst ab.'],
 tunnel:['Wo bleibt eine kleine Pfütze am längsten erhalten?',['Im kühlen Schatten der Grotte','Auf einem heißen schwarzen Stein','Auf der sonnigen Felskante','Im trockenen Wind'],0,'Wärme und Wind lassen Wasser schneller verdunsten.'],
 silver:['Was hilft den Spiegelblättern, Wasser zu sparen?',['Dunkle Flecken','Löcher in der Blattfläche','Ein kurzer Stiel','Eine Schicht aus Wachs'],3,'Suche nach einer Schicht, die das Blatt umhüllt.'],
 glacia:['Wo verliert ein warmes Tier am wenigsten Wärme durch Wind?',['Oben auf der Eisspitze','Hinter einem großen Kristall','Auf der offenen Eisfläche','Auf einem hohen Grat'],1,'Ein Hindernis kann den Wind abhalten.'],
 ice:['Ein See friert an der Oberfläche zu. Was kann darunter passieren?',['Es kann Wasser flüssig bleiben.','Das ganze Wasser verdunstet sofort.','Das Eis lässt mehr Licht durch.','Der See wird durch Eis heiß.'],0,'Die Eisdecke wirkt wie eine Decke über dem Wasser.'],
 snow:['Warum wachsen die Pflanzen hier so dicht am Boden?',['Dort liegt nie Schnee.','Dort ist es immer hell.','Dort trifft sie weniger Wind.','Dort sind keine Wurzeln nötig.'],2,'Vergleiche eine niedrige Pflanze mit einem hohen Baum im Sturm.'],
 aquaris:['Ein kleines Tier möchte sich ausruhen. Wo muss es am wenigsten gegen die Strömung anschwimmen?',['Mitten in der Engstelle','Hinter einem Felsblock','Im stärksten Wasserwirbel','Direkt vor dem Felsbogen'],1,'Achte darauf, wo ein Hindernis die Strömung bremst.'],
 reef:['Was liefert den Algen Energie, um Zucker zu bilden?',['Sand','Salz','Meereswellen','Sonnenlicht'],3,'Überlege, was im flachen Wasser noch bis zum Boden dringt.'],
 deep:['Welche Energie nutzen manche Mikroorganismen an dunklen Tiefseequellen?',['Mondlicht','Chemische Energie aus Stoffen im Wasser','Licht der Sonne','Schall von Meerestieren'],1,'Die Lösung steckt in den Stoffen, die aus der Quelle austreten.'],
 jungle:['Wo würde ein leichtes Blatt im Bach am langsamsten treiben?',['Direkt am Wasserfall','Zwischen zwei engen Steinen','In einer geschützten Mulde','Mitten im schnellen Strom'],2,'Suche nach ruhigem Wasser abseits der Strömung.'],
 canopy:['Wo könnte ein kleines Tier nach einem Schauer oben im Baum trinken?',['Im Kelch der Riesenblüte','An der trockenen Astunterseite','An einer glatten, steilen Spitze','Im Wind zwischen den Bäumen'],0,'Eine Form wie eine Schüssel hält Wasser fest.'],
 grotto:['Woraus gewinnen die Pilze in der dunklen Höhle Energie?',['Aus ihrem eigenen Leuchten','Aus Schatten','Aus dem Wasser allein','Aus organischen Resten wie Laub'],3,'Auch abgestorbene Pflanzen enthalten noch energiereiche Stoffe.'],
 levitas:['Du springst auf Levitas genauso schnell nach oben wie auf der Erde. Was passiert bei geringerer Schwerkraft?',['Du fällst sofort zurück.','Du schwebst für immer.','Du bleibst länger in der Luft.','Du fliegst seitwärts los.'],2,'Die Schwerkraft zieht dich weiter nach unten, aber schwächer.'],
 airy:['Welcher Samen wird vom Wind besonders gut getragen?',['Eine schwere, glatte Kugel','Ein leichter Samen mit großer Flugfläche','Eine kompakte, schwere Nuss','Ein Samen mit einem dicken Steinmantel'],1,'Denke an die Form eines Fallschirms.'],
 island:['Wo findet ein winziges Tier Wasser in kleinen Tropfen, weit genug von der Absturzkante entfernt?',['Im trockenen Sand','Auf einem kahlen, heißen Stein','Im freien Fall','Im feuchten Moos am Teich'],3,'Zwischen vielen kleinen Blättchen kann Wasser hängen bleiben.'],
 crystalia:['Warum kann es am Spiegelsee blenden?',['Glatte Flächen werfen Sonnenlicht in deine Augen.','Das Wasser schluckt das gesamte Licht.','Der Schatten erzeugt Licht.','Kristalle ziehen die Sonne an.'],0,'Denke daran, was du in einem Spiegel siehst.'],
 prism:['Ein Kristall teilt weißes Licht in ein buntes Band. Wie entsteht es?',['Der Kristall bemalt das Licht.','Er verschluckt alle Farben.','Die Farben werden unterschiedlich stark abgelenkt.','Der Schatten mischt Farben hinein.'],2,'Die Farben stecken schon im weißen Licht.'],
 shard:['Was macht ein raues Blatt mit dem Licht?',['Es bündelt alles in einem Strahl.','Es streut das Licht in viele Richtungen.','Es erzeugt eigenes Licht.','Es lässt alles Licht gerade hindurch.'],1,'Viele winzige Flächen zeigen in unterschiedliche Richtungen.']
}
const fieldNotes=[
 ['Spüre die Hitze im Lavatal. Suche den Unterschied zwischen glühenden Rissen und schwarzer Kruste.','Schau nach, wo im kühlen Fels Wasser glitzert.','Suche die silbernen Blätter. Achte auf ihre hellen Ränder.'],
 ['Sieh dir die Spuren des eisigen Windes am Eisfall an.','Vergleiche das tiefe Blau des Wassers mit dem hellen Eis.','Achte darauf, wie niedrig die Pflanzen im Schnee wachsen.'],
 ['Folge den Blasen im Wasser. Sieh dir die geschützten Stellen hinter den Felsen an.','Beobachte das Licht zwischen den langen Algenbändern.','Suche die leuchtenden Quellen. Merke dir, wie dunkel es um sie herum ist.'],
 ['Schau, wie der Wasserfall Gischt aufwirbelt. Suche feuchte Steine im Bach.','Vergleiche die riesige Blüte mit den Bäumen in der Ferne.','Entdecke die dunklen, feuchten Winkel zwischen den Wurzeln.'],
 ['Sieh unter die schwebenden Felsen. Achte auf die tiefen Lücken zwischen den Inseln.','Suche die leichten Federn und beobachte die Windrichtung.','Verfolge den Weg des Wassers vom Teich bis hinunter in die Wolken.'],
 ['Suche die Bergspitzen, die sich im Wasser spiegeln.','Verfolge das farbige Licht vom Kristall bis zum Wasser.','Vergleiche die matten Blätter mit den funkelnden Kristallkanten.']
]
function asset(key){return key+'.webp'}
