from django.db import models

class Country(models.Model):
    name = models.CharField(max_length=200, unique=True)
    code = models.CharField(max_length=3, unique=True)  # ISO alpha-3

    def __str__(self):
        return self.name

class SocioEnergyIndicator(models.Model):
    country = models.ForeignKey(Country, on_delete=models.CASCADE, related_name='indicators')
    year = models.IntegerField()
    electricity_access = models.FloatField(null=True, blank=True)  # % population
    co2_emissions = models.FloatField(null=True, blank=True)       # tonnes per capita
    gdp_per_capita = models.FloatField(null=True, blank=True)
    energy_intensity = models.FloatField(null=True, blank=True)    # MJ per GDP
    renewable_share = models.FloatField(null=True, blank=True)     # % energy mix
    population = models.FloatField(null=True, blank=True)

    class Meta:
        unique_together = ['country', 'year']

    def __str__(self):
        return f"{self.country.name} - {self.year}"

class ClusterResult(models.Model):
    algorithm = models.CharField(max_length=50)  # 'kmeans', 'dbscan', 'gmm'
    n_clusters = models.IntegerField()
    parameters = models.JSONField(default=dict)   # hyperparamètres utilisés
    created_at = models.DateTimeField(auto_now_add=True)
    silhouette_score = models.FloatField(null=True, blank=True)

    def __str__(self):
        return f"{self.algorithm} ({self.n_clusters} clusters) - {self.created_at.date()}"

class CountryCluster(models.Model):
    cluster_result = models.ForeignKey(ClusterResult, on_delete=models.CASCADE, related_name='assignments')
    country = models.ForeignKey(Country, on_delete=models.CASCADE)
    year = models.IntegerField()
    cluster_label = models.IntegerField()
    distance_to_centroid = models.FloatField(null=True, blank=True)

    class Meta:
        unique_together = ['cluster_result', 'country', 'year']

    def __str__(self):
        return f"{self.country.code} - year {self.year} - cluster {self.cluster_label}"
    