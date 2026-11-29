# Wraps each assets/photos <img> in <picture> with an AVIF source; data-full -> large AVIF. Usage: perl -0pi wire.pl index.html
my %w = (default => [900,1500], 'dino-full-setup' => [1200,2000]);
sub srcset { my $n = shift;
  return "assets/photos/$n-600.avif 600w, assets/photos/$n-1200.avif 756w" if $n eq 'strawberry-berry-sweet';
  my ($a,$b) = @{ $w{$n} || $w{default} };
  my $s = "assets/photos/$n-1200.avif ${a}w, assets/photos/$n-2000.avif ${b}w";
  $s .= ", assets/photos/$n-2600.avif 1950w" if $n eq 'leopard-wild-one';
  return $s; }
s{data-full="assets/photos/([\w-]+)\.webp"}{ my $n=$1; 'data-full="assets/photos/'.$n.($n eq 'strawberry-berry-sweet' ? '-1200' : '-2000').'.avif"' }ge;
s{(<img src="assets/photos/([\w-]+)\.webp"[^>]*>)}{ my ($tag,$n)=($1,$2);
  my $sizes = $tag =~ /fetchpriority/ ? '(min-width:900px) 460px, 90vw' : $tag =~ /class="?arch|loading="lazy" alt/ ? '(min-width:900px) 36vw, 78vw' : '(min-width:900px) 32vw, 90vw';
  qq{<picture><source type="image/avif" srcset="}.srcset($n).qq{" sizes="$sizes">$tag</picture>} }ge;
