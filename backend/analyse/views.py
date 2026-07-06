from rest_framework import viewsets
from .models import Country, SocioEnergyIndicator, ClusterResult, CountryCluster
from .serializers import (
    CountrySerializer,
    SocioEnergyIndicatorSerializer,
    ClusterResultSerializer,
    CountryClusterSerializer,
)

class CountryViewSet(viewsets.ModelViewSet):
    queryset = Country.objects.all()
    serializer_class = CountrySerializer

class SocioEnergyIndicatorViewSet(viewsets.ModelViewSet):
    queryset = SocioEnergyIndicator.objects.all()
    serializer_class = SocioEnergyIndicatorSerializer

class ClusterResultViewSet(viewsets.ModelViewSet):
    queryset = ClusterResult.objects.all()
    serializer_class = ClusterResultSerializer

class CountryClusterViewSet(viewsets.ModelViewSet):
    queryset = CountryCluster.objects.all()
    serializer_class = CountryClusterSerializer
